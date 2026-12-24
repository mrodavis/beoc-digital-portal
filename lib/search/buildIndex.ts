import type { Lesson } from "@/types/lesson";
import type { SearchArea, SearchDoc } from "./types";
import {
  academicPrograms,
  ehrSimulatorPath,
  googleWorkspacePath,
  msOfficePath,
  paperTradingPath,
  technicalPrograms,
} from "@/lib/content/catalog";
import { programList } from "@/lib/content/programs";
import { officeApps, officeAppTitles } from "@/lib/content/ms-office";
import { techFoundationsModules } from "@/lib/content/office-assistant/tech-foundations/modules";
import { officeAppsModules } from "@/lib/content/office-assistant/office-apps/modules";
import { introDatabaseModules } from "@/lib/content/office-assistant/intro-database/modules";
import { modernOfficeModules } from "@/lib/content/office-assistant/modern-office/modules";
import { googleWorkspaceModules } from "@/lib/content/google-workspace";
import { introToEHRModules } from "@/lib/content/ehr/intro-to-ehr";
import { eng0300Skills } from "@/lib/content/eng0300/skills";
import { writingTiers } from "@/lib/content/eng0300/writing/tiers";
import { allTopics } from "@/lib/content/engl0150/topics";

/**
 * Builds the site search index from the portal's content files.
 *
 * Served as a static file by app/search-index.json/route.ts, so it is
 * regenerated on every deploy and never drifts from what the pages show.
 *
 * TO ADD A NEW COURSE: call addCourse() below with its landing URL and module
 * list. Any module list shaped { moduleNumber, moduleSlug, title, description,
 * lessons } works, and lesson URLs follow {courseUrl}/{moduleSlug}/{lessonSlug}.
 */

type ModuleLike = {
  moduleNumber: number;
  moduleSlug: string;
  title: string;
  description?: string;
  lessons: Lesson[];
  whatYoullLearn?: string[];
};

type CourseInfo = {
  title: string;
  url: string;
  description: string;
  /** Crumbs above the course itself, e.g. ["Office Administrative Professional (OAP)"]. */
  parents?: string[];
  keywords?: string;
  area: SearchArea;
  catalogHref: string;
};

const catalog = [...technicalPrograms, ...academicPrograms, msOfficePath, googleWorkspacePath, ehrSimulatorPath];
const catalogByHref = new Map(catalog.map((c) => [c.href, c]));

function areaOf(href: string, fallback: SearchArea): SearchArea {
  return (catalogByHref.get(href)?.area as SearchArea | undefined) ?? fallback;
}

/** Trim to a readable result snippet without cutting a word in half. */
function snippet(text: string | undefined, max = 180): string {
  if (!text) return "";
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

function join(parts: (string | undefined | false)[]): string {
  return parts.filter(Boolean).join(" · ");
}

function lessonKeywords(lesson: Lesson): string {
  const parts: string[] = [...(lesson.objectives ?? [])];
  for (const section of lesson.sections ?? []) {
    parts.push(section.heading);
    for (const block of section.blocks ?? []) {
      if (block.type === "key-terms") for (const t of block.terms) parts.push(t.term);
    }
  }
  return join(parts);
}

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];
  const seen = new Set<string>();
  const add = (doc: SearchDoc) => {
    if (seen.has(doc.id)) return;
    seen.add(doc.id);
    docs.push(doc);
  };

  function addCourse(course: CourseInfo, modules: ModuleLike[]) {
    const parents = course.parents ?? [];
    const base = { area: course.area, catalogHref: course.catalogHref };

    add({
      ...base,
      id: course.url,
      kind: "course",
      title: course.title,
      crumbs: parents,
      description: snippet(course.description),
      keywords: course.keywords ?? "",
    });

    for (const m of modules) {
      const moduleUrl = `${course.url}/${m.moduleSlug}`;
      const moduleTitle = `Module ${m.moduleNumber}: ${m.title}`;
      add({
        ...base,
        id: moduleUrl,
        kind: "module",
        title: moduleTitle,
        crumbs: [...parents, course.title],
        description: snippet(m.description),
        keywords: join(m.whatYoullLearn ?? []),
      });

      for (const lesson of m.lessons ?? []) {
        add({
          ...base,
          id: `${moduleUrl}/${lesson.slug}`,
          kind: "lesson",
          title: lesson.title,
          crumbs: [...parents, course.title, moduleTitle],
          description: snippet(lesson.description),
          keywords: lessonKeywords(lesson),
        });
      }
    }
  }

  /* ── Career and academic programs ─────────────────────────────── */
  for (const p of programList) {
    const href = `/learning-paths/programs/${p.slug}`;
    const entry = catalogByHref.get(href);
    addCourse(
      {
        title: p.title,
        url: href,
        description: p.description,
        keywords: join([entry?.abbr, p.shortTitle, ...p.careerRoles, ...(p.relatedCertifications ?? []).map((c) => c.name)]),
        area: areaOf(href, p.group === "Academic Programs" ? "Academic" : "Healthcare"),
        catalogHref: href,
      },
      p.modules
    );
  }

  /* ── Office Administrative Professional (OAP) ─────────────────── */
  const oapHref = "/learning-paths/office-assistant";
  const oap = catalogByHref.get(oapHref)!;
  add({
    id: oapHref,
    kind: "course",
    title: oap.title,
    crumbs: [],
    description: snippet(oap.description),
    keywords: join([oap.abbr, "office assistant", "administrative assistant"]),
    area: "Business",
    catalogHref: oapHref,
  });
  const oapCourses: [string, string, string, ModuleLike[]][] = [
    ["tech-foundations", "Technology Foundations", "Core computer skills, digital literacy, and workplace technology essentials for the modern office.", techFoundationsModules],
    ["office-apps", "Office Productivity Applications", "Microsoft Word, Excel, PowerPoint, Outlook, and Access, plus Google Workspace, for daily professional use.", officeAppsModules],
    ["intro-database", "Managing Office Data", "Organize, manage, and work with data using spreadsheets and office database systems.", introDatabaseModules],
    ["modern-office", "Cloud Technology with AI", "Computer and cloud fundamentals, IaaS, PaaS and SaaS, Windows and file management, networking, AI foundations, and the cloud tools and AI-powered workflows of a real office.", modernOfficeModules],
  ];
  for (const [slug, title, description, modules] of oapCourses) {
    addCourse(
      { title, url: `${oapHref}/${slug}`, description, parents: [oap.title], area: "Business", catalogHref: oapHref },
      modules
    );
  }

  /* ── Electronic Health Records ────────────────────────────────── */
  const ehrHref = "/learning-paths/ehr";
  const ehr = catalogByHref.get(ehrHref)!;
  add({
    id: ehrHref,
    kind: "course",
    title: ehr.title,
    crumbs: [],
    description: snippet(ehr.description),
    keywords: join([ehr.abbr, "EHR", "electronic medical records", "EMR"]),
    area: "Healthcare",
    catalogHref: ehrHref,
  });
  addCourse(
    {
      title: "Introduction to Electronic Health Records",
      url: `${ehrHref}/intro-to-ehr`,
      description:
        "Patient workflow, the healthcare revenue cycle, medical coding (ICD, CPT, HCPCS), legal compliance, and weekly hands-on labs in the BEOC EHR Simulator.",
      parents: [ehr.title],
      area: "Healthcare",
      catalogHref: ehrHref,
    },
    introToEHRModules
  );

  /* ── Microsoft Office ─────────────────────────────────────────── */
  add({
    id: msOfficePath.href,
    kind: "course",
    title: msOfficePath.title,
    crumbs: [],
    description:
      "Word, Excel, PowerPoint, Access, Outlook, Teams, and OneDrive, from beginner to Microsoft Office Specialist (MOS) certification level.",
    keywords: join(["MOS", "Microsoft 365", "Office 365", ...Object.values(officeAppTitles)]),
    area: "Business",
    catalogHref: msOfficePath.href,
  });
  const appDescriptions: Record<string, string> = {
    word: "Professional document creation, formatting, collaboration tools, and certification-level training.",
    excel: "Data analysis, formulas, PivotTables, dashboards, and real-world spreadsheet skills.",
    access: "Table design, relationships, queries and SQL, and the forms and reports people actually use.",
    powerpoint: "Slide design, storytelling, visual communication, and presentation skills.",
    outlook: "Professional email, calendar and scheduling, contacts, tasks, and keeping a busy inbox under control.",
    teams: "Chats, channels, meetings, shared files, and working with a team in one place.",
    onedrive: "Cloud storage, syncing, sharing with the right permissions, version history, and recovering files.",
  };
  for (const [app, modules] of Object.entries(officeApps)) {
    addCourse(
      {
        title: officeAppTitles[app],
        url: `${msOfficePath.href}/${app}`,
        description: appDescriptions[app] ?? "",
        parents: [msOfficePath.title],
        area: "Business",
        catalogHref: msOfficePath.href,
      },
      modules as ModuleLike[]
    );
  }

  /* ── Google Workspace ─────────────────────────────────────────── */
  addCourse(
    {
      title: googleWorkspacePath.title,
      url: googleWorkspacePath.href,
      description: googleWorkspacePath.description,
      keywords: "Drive · Docs · Sheets · Slides · Gmail · Calendar · Meet · Google",
      area: "Business",
      catalogHref: googleWorkspacePath.href,
    },
    googleWorkspaceModules as ModuleLike[]
  );

  /* ── ENG0300 Reading for Academics ────────────────────────────── */
  const eng = academicPrograms.find((a) => a.href === "/eng0300")!;
  const engBase = { area: "Academic" as const, catalogHref: "/eng0300" };
  add({
    ...engBase,
    id: "/eng0300",
    kind: "course",
    title: eng.title,
    crumbs: [],
    description: snippet(eng.description),
    keywords: "ENG0300 · Academic Bridge · Reading Lab · TABE · reading comprehension",
  });
  for (const s of eng0300Skills) {
    add({
      ...engBase,
      id: `/eng0300/skills/${s.slug}`,
      kind: "module",
      title: `Skill Lab: ${s.title}`,
      crumbs: [eng.title],
      description: snippet(s.description),
      keywords: join([s.shortTitle, ...s.objectives, ...s.lesson.map((l) => l.heading)]),
    });
  }
  for (const t of writingTiers) {
    add({
      ...engBase,
      id: `/eng0300/writing-lab/${t.slug}`,
      kind: "module",
      title: `Writing Lab: ${t.title}`,
      crumbs: [eng.title, "Writing Lab"],
      description: snippet(t.description),
      keywords: "writing · paragraph · sentence",
    });
  }

  /* ── ENGL0150 Writing for the Workplace ───────────────────────── */
  const engl = academicPrograms.find((a) => a.href === "/engl0150")!;
  const englBase = { area: "Academic" as const, catalogHref: "/engl0150" };
  add({
    ...englBase,
    id: "/engl0150",
    kind: "course",
    title: engl.title,
    crumbs: [],
    description: snippet(engl.description),
    keywords: "ENGL0150 · healthcare writing · grammar · documentation",
  });
  for (const t of allTopics) {
    const question = typeof t.essentialQuestion === "string" ? t.essentialQuestion : "";
    const grammar = Array.isArray(t.grammar) ? t.grammar.map((g) => g.heading) : [];
    add({
      ...englBase,
      id: `/engl0150/topics/${t.number}`,
      kind: "module",
      title: t.track === "advanced" ? `Advanced Topic: ${t.title}` : `Topic ${t.number}: ${t.title}`,
      crumbs: [engl.title, `Unit ${t.unit.number}: ${t.unit.title}`],
      description: snippet(question || t.concepts[0]),
      keywords: join([...t.concepts, ...grammar, ...(t.programs ?? [])]),
    });
  }

  /* ── Tools and standalone pages ───────────────────────────────── */
  const tools: Omit<SearchDoc, "kind">[] = [
    {
      id: "/ehr-simulator",
      title: "BEOC EHR Simulator",
      crumbs: [],
      description: "How to join your class in the EHR Simulator, what you will practice, and how your work is graded.",
      keywords: "EHR · simulator · patient chart · vitals · orders · results · scheduling · billing · class code · Epic",
      area: "Healthcare",
      catalogHref: ehrSimulatorPath.href,
    },
    {
      id: "/workspace-simulator",
      title: "Workspace Simulator",
      crumbs: [],
      description: "Practice on task boards, in a CRM, an inbox and a calendar. How to join your class and how scenarios are graded.",
      keywords: "task board · CRM · Trello · HubSpot · inbox · calendar · class code",
      area: "Business",
      catalogHref: "/workspace-simulator",
    },
    {
      id: "/paper-trading",
      title: paperTradingPath.title,
      crumbs: [],
      description: paperTradingPath.description,
      keywords:
        "financial literacy · investing · stocks · stock market · index fund · mutual fund · dividends · diversification · short selling · options · calls · puts · simulator",
      area: paperTradingPath.area,
      catalogHref: paperTradingPath.href,
    },
    {
      id: "/typing-lab",
      title: "Typing Lab",
      crumbs: [],
      description: "Learn touch typing key by key, take timed tests, and practice data entry, 10-key, and medical terms.",
      keywords: "typing · keyboarding · touch typing · WPM · words per minute · data entry · 10-key",
      area: "Business",
      catalogHref: "/typing-lab",
    },
    {
      id: "/progress",
      title: "My Progress",
      crumbs: [],
      description: "Track which lessons you have completed across every course in the portal.",
      keywords: "progress · completed lessons",
      area: "Business",
      catalogHref: "/progress",
    },
    {
      id: "/learning-paths/certification",
      title: "Certification Preparation",
      crumbs: [],
      description: "Prepare for industry-recognized certifications that validate your skills.",
      keywords: "certification · MOS · Microsoft Office Specialist · exam prep",
      area: "Business",
      catalogHref: "/learning-paths/certification",
    },
    {
      id: "/learning-paths/office-assistant/tech-foundations/class-exercises",
      title: "Class Exercises: Technology Foundations",
      crumbs: [oap.title, "Technology Foundations"],
      description: "Practice labs, simulators, and the Unit 1 review from Digital Literacy I, organized by topic.",
      keywords: "Digital Literacy · INFO3020 · practice labs",
      area: "Business",
      catalogHref: oapHref,
    },
    {
      ...engBase,
      id: "/eng0300/tabe",
      title: "TABE Prep Center",
      crumbs: [eng.title],
      description: "TABE Reading overview, question-type strategies, and test-taking guidance.",
      keywords: "TABE · test prep · reading test · mock test",
    },
    {
      ...engBase,
      id: "/eng0300/tabe/language",
      title: "TABE Language Prep",
      crumbs: [eng.title, "TABE Prep Center"],
      description: "Seven question-type guides for the TABE Language subtest, with worked examples.",
      keywords: "TABE · language · grammar · test prep",
    },
    {
      ...engBase,
      id: "/eng0300/practice",
      title: "Practice Center",
      crumbs: [eng.title],
      description: "Reading practice you can filter by skill, difficulty, and passage type, with instant feedback.",
      keywords: "reading practice · passages",
    },
    {
      ...engBase,
      id: "/eng0300/resources",
      title: "Resources",
      crumbs: [eng.title],
      description: "Reading strategies, vocabulary tools, TABE practice, reference guides, and vetted external resources.",
      keywords: "resources · reading strategies · vocabulary",
    },
    {
      ...engBase,
      id: "/eng0300/class-exercises",
      title: "Class Exercises: ENG0300",
      crumbs: [eng.title],
      description: "The practice pages, skill labs, and TABE prep from ENG0300, organized by reading skill.",
      keywords: "class exercises · reading",
    },
    {
      ...engBase,
      id: "/eng0300/writing-lab",
      title: "Writing Lab",
      crumbs: [eng.title],
      description: "Sentence, paragraph, and short response practice, plus the Sentence Skills practice engine.",
      keywords: "writing · paragraph · short response",
    },
    {
      ...engBase,
      id: "/eng0300/writing-lab/sentence-skills",
      title: "Sentence Skills",
      crumbs: [eng.title, "Writing Lab"],
      description: "Grammar and sentence practice with an explanation for every choice.",
      keywords: "grammar · punctuation · sentence fragments · run-on · subject-verb agreement",
    },
    {
      ...engBase,
      id: "/eng0300/writing-lab/transitions",
      title: "Transition Words",
      crumbs: [eng.title, "Writing Lab"],
      description: "Academic transition and signal word flashcards in four modes.",
      keywords: "transitions · signal words · flashcards",
    },
    {
      ...englBase,
      id: "/engl0150/word-bank",
      title: "Healthcare Word Bank",
      crumbs: [engl.title],
      description: "Spelling and usage words with study, spelling, and usage practice.",
      keywords: "vocabulary · spelling · medical terms · flashcards",
    },
    {
      ...englBase,
      id: "/engl0150/portfolio",
      title: "Writing Portfolio",
      crumbs: [engl.title],
      description: "A record of process and progress across five pieces of healthcare writing.",
      keywords: "portfolio · writing",
    },
    {
      ...englBase,
      id: "/engl0150/final",
      title: "Final Assessment: Integrated Healthcare Communication & Grammar",
      crumbs: [engl.title],
      description: "The ENGL0150 final assessment.",
      keywords: "final exam · final assessment",
    },
  ];
  for (const t of tools) add({ ...t, kind: "tool" });

  return docs;
}
