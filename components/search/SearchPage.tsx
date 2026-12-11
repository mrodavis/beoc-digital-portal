"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SearchResultItem from "./SearchResultItem";
import { groupHits, KIND_LABEL } from "@/lib/search/engine";
import { useSearchEngine } from "@/lib/search/useSearchEngine";
import type { SearchArea } from "@/lib/search/types";

const AREAS: ("All" | SearchArea)[] = ["All", "Healthcare", "Business", "Public Safety", "Hospitality", "Academic"];
const SUGGESTIONS = ["Excel", "Phlebotomy", "ICD-10", "Mail merge", "Vital signs", "HIPAA", "TABE", "Typing"];
const GROUP_PREVIEW = 25;

/** Full results page at /search?q=… */
export default function SearchPage() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState(() => params.get("q") ?? "");
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const { engine, status } = useSearchEngine(true);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the URL in step with the box, so results can be bookmarked and the
  // back button returns to them.
  useEffect(() => {
    const t = setTimeout(() => {
      const next = q.trim() ? `${pathname}?q=${encodeURIComponent(q.trim())}` : pathname;
      router.replace(next, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [q, pathname, router]);

  useEffect(() => {
    if (!params.get("q")) inputRef.current?.focus();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => setExpanded({}), [q, area]);

  const term = q.trim();
  const response = useMemo(() => (engine ? engine.search(term) : { hits: [], loose: false }), [engine, term]);

  const areaCounts = useMemo(() => {
    const c = new Map<string, number>();
    for (const h of response.hits) c.set(h.area, (c.get(h.area) ?? 0) + 1);
    return c;
  }, [response]);

  const filtered = area === "All" ? response.hits : response.hits.filter((h) => h.area === area);
  const groups = groupHits(filtered);

  return (
    <div className="container-x pb-16 pt-10 sm:pt-14">
      <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">Search</h1>
      <p className="mt-3 text-[17px] text-ink-soft">Find any program, course, module, or lesson on BEOC Digital.</p>

      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          inputRef.current?.blur();
        }}
        className="mt-7 flex max-w-[720px] gap-2 rounded-[18px] border border-ink-line bg-white p-2 shadow-[0_12px_30px_-18px_rgba(11,27,51,0.35)]"
      >
        <label htmlFor="search-page-input" className="sr-only">
          Search courses and lessons
        </label>
        <input
          ref={inputRef}
          id="search-page-input"
          type="search"
          autoComplete="off"
          spellCheck={false}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search courses and lessons (try Excel or phlebotomy)"
          className="min-w-0 flex-1 bg-transparent px-3 text-[16px] text-ink outline-none placeholder:text-ink-muted"
        />
        <button type="submit" className="rounded-xl bg-primary-600 px-5 py-3 font-semibold text-white hover:bg-primary-700">
          Search
        </button>
      </form>

      {term.length < 2 ? (
        <div className="mt-10">
          <p className="text-[15px] font-semibold text-ink-soft">Popular searches</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQ(s)}
                className="rounded-full border border-ink-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ink/30"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : status === "error" ? (
        <p className="mt-10 text-ink-muted" role="status">
          Search couldn&apos;t load. Check your connection and refresh the page.
        </p>
      ) : status !== "ready" ? (
        <p className="mt-10 text-ink-muted" role="status">
          Loading search…
        </p>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-2.5" aria-label="Filter by area">
            {AREAS.map((a) => {
              const n = a === "All" ? response.hits.length : areaCounts.get(a) ?? 0;
              if (a !== "All" && n === 0) return null;
              return (
                <button
                  key={a}
                  type="button"
                  onClick={() => setArea(a)}
                  aria-pressed={area === a}
                  className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                    area === a ? "bg-ink text-white" : "border border-ink-line bg-white text-ink hover:border-ink/30"
                  }`}
                >
                  {a === "All" ? "All results" : a} <span className="opacity-60">{n}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-[15px] text-ink-muted" role="status">
            {filtered.length === 0
              ? `No matches for “${term}”.`
              : `${filtered.length} ${filtered.length === 1 ? "result" : "results"} for “${term}”${area === "All" ? "" : ` in ${area}`}.`}
            {response.loose && " No page matches every word, so these match some of them."}
          </p>

          {filtered.length === 0 && (
            <p className="mt-2 text-[15px] text-ink-muted">
              Check the spelling, try fewer words, or search for a course name like Excel or Medical Assisting.
            </p>
          )}

          <div className="mt-4 space-y-10">
            {groups.map((g) => {
              const open = expanded[g.kind] || g.hits.length <= GROUP_PREVIEW;
              const shown = open ? g.hits : g.hits.slice(0, GROUP_PREVIEW);
              return (
                <section key={g.kind} aria-labelledby={`group-${g.kind}`}>
                  <h2 id={`group-${g.kind}`} className="font-display text-2xl font-bold tracking-tight text-ink">
                    {KIND_LABEL[g.kind].group} <span className="text-lg font-semibold text-ink-muted">{g.hits.length}</span>
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {shown.map((hit) => (
                      <li key={hit.id}>
                        <SearchResultItem hit={hit} />
                      </li>
                    ))}
                  </ul>
                  {!open && (
                    <button
                      type="button"
                      onClick={() => setExpanded((x) => ({ ...x, [g.kind]: true }))}
                      className="mt-3 rounded-xl border border-ink-line bg-white px-4 py-2.5 text-sm font-semibold text-primary-600 hover:border-primary-200"
                    >
                      Show all {g.hits.length} {KIND_LABEL[g.kind].group.toLowerCase()}
                    </button>
                  )}
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
