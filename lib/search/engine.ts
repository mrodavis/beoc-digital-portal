import MiniSearch, { type Query } from "minisearch";
import type { SearchDoc, SearchKind } from "./types";

/**
 * Client-side site search.
 *
 * The index (/search-index.json) is fetched once, the first time a search box
 * is focused, and searched in the browser. No search service, no API keys.
 *
 * Matching rules:
 *   - Partial words match ("phleb" finds Phlebotomy, "vlook" finds VLOOKUP).
 *   - Small typos are forgiven on longer words ("hippa" finds HIPAA).
 *   - Every word must match. If nothing does, it falls back to any word.
 *   - A course whose title matches outranks its modules, and a module outranks
 *     its lessons, so "excel" opens with the Excel course, not one lesson.
 */

export type SearchHit = SearchDoc & {
  score: number;
  /** Indexed words that matched, used for highlighting. */
  terms: string[];
};

export type SearchResponse = {
  hits: SearchHit[];
  /** True when no page matched every word and the results match some words. */
  loose: boolean;
};

/**
 * Everyday words students type, mapped to the words the lessons use.
 * Each pattern runs against the lowercased query; a match adds a search with
 * the phrase swapped for each alternative.
 */
const SYNONYMS: [RegExp, string[]][] = [
  [/\b(blood draws?|draw(?:ing)? blood|blood collection)\b/, ["venipuncture", "phlebotomy"]],
  [/\bspreadsheets?\b/, ["excel", "sheets"]],
  [/\be-?mails?\b/, ["email", "outlook", "gmail"]],
  [/\b(ekg|ecg)\b/, ["ekg", "ecg", "electrocardiogram"]],
  [/\bicd ?10\b/, ["icd-10"]],
  [/\bhippa\b/, ["hipaa"]],
  [/\b(keyboarding|wpm)\b/, ["typing"]],
  [/\bdatabases?\b/, ["access", "database"]],
  [/\bword process(?:ing|or)\b/, ["word"]],
  [/\bvitals\b/, ["vital signs"]],
  [/\b(slideshow|slide deck)\b/, ["powerpoint", "slides"]],
  [/\bbp\b/, ["blood pressure"]],
  [/\bemr\b/, ["ehr", "electronic health records"]],
  [/\bmed\b/, ["medical"]],
];

const KIND_BOOST: Record<SearchKind, number> = { course: 3, tool: 2, module: 1.8, lesson: 1 };

export class SearchEngine {
  private readonly mini: MiniSearch<SearchDoc>;
  private readonly byId: Map<string, SearchDoc>;
  readonly size: number;

  constructor(docs: SearchDoc[]) {
    this.byId = new Map(docs.map((d) => [d.id, d]));
    this.size = docs.length;
    this.mini = new MiniSearch<SearchDoc>({
      fields: ["title", "crumbs", "description", "keywords"],
      extractField: (doc, field) =>
        field === "crumbs" ? doc.crumbs.join(" ") : (doc[field as keyof SearchDoc] as string),
      searchOptions: {
        boost: { title: 5, crumbs: 2, keywords: 1.5, description: 1 },
        prefix: true,
        fuzzy: (term) => (term.length >= 5 ? 0.2 : false),
        boostDocument: (id, term) => {
          const doc = this.byId.get(id as string);
          if (!doc) return 1;
          return doc.title.toLowerCase().includes(term) ? KIND_BOOST[doc.kind] : 1;
        },
      },
    });
    this.mini.addAll(docs);
  }

  search(raw: string): SearchResponse {
    const q = raw.trim().toLowerCase();
    if (q.length < 2) return { hits: [], loose: false };

    const variants = [q];
    for (const [pattern, alternatives] of SYNONYMS) {
      if (pattern.test(q)) for (const alt of alternatives) variants.push(q.replace(pattern, alt));
    }

    const run = (combineWith: "AND" | "OR") => {
      const query: Query = {
        combineWith: "OR",
        queries: variants.map((v) => ({ combineWith, queries: [v] })),
      };
      return this.mini.search(query);
    };

    let results = run("AND");
    let loose = false;
    if (!results.length && q.includes(" ")) {
      results = run("OR");
      loose = results.length > 0;
    }

    const hits: SearchHit[] = [];
    for (const r of results) {
      const doc = this.byId.get(r.id as string);
      if (doc) hits.push({ ...doc, score: r.score, terms: r.terms });
    }
    return { hits, loose };
  }
}

let loading: Promise<SearchEngine> | null = null;

/** Fetches the index once per page load. Safe to call on every focus. */
export function loadSearchEngine(): Promise<SearchEngine> {
  if (!loading) {
    loading = fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error(`Search index returned ${res.status}`);
        return res.json() as Promise<SearchDoc[]>;
      })
      .then((docs) => new SearchEngine(docs))
      .catch((err) => {
        loading = null; // let the next focus try again
        throw err;
      });
  }
  return loading;
}

/**
 * Groups hits by kind (course, module, lesson, tool), keeping score order
 * within each group. Groups are ordered by their best hit, so a search for
 * "vlookup" leads with the lesson that teaches it rather than every module
 * that mentions it.
 */
export function groupHits(hits: SearchHit[]): { kind: SearchKind; hits: SearchHit[] }[] {
  const groups = new Map<SearchKind, SearchHit[]>();
  for (const h of hits) {
    const g = groups.get(h.kind);
    if (g) g.push(h);
    else groups.set(h.kind, [h]);
  }
  return [...groups.entries()].map(([kind, hits]) => ({ kind, hits }));
}

/** Counts module and lesson hits per home-page catalog entry. */
export function countByCatalog(hits: SearchHit[]): Map<string, { lessons: number; modules: number }> {
  const counts = new Map<string, { lessons: number; modules: number }>();
  for (const h of hits) {
    if (h.kind !== "lesson" && h.kind !== "module") continue;
    const c = counts.get(h.catalogHref) ?? { lessons: 0, modules: 0 };
    if (h.kind === "lesson") c.lessons++;
    else c.modules++;
    counts.set(h.catalogHref, c);
  }
  return counts;
}

export const KIND_LABEL: Record<SearchKind, { one: string; group: string }> = {
  course: { one: "Course", group: "Programs & courses" },
  module: { one: "Module", group: "Modules" },
  lesson: { one: "Lesson", group: "Lessons" },
  tool: { one: "Tool", group: "Tools & pages" },
};
