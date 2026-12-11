/**
 * Site search record.
 *
 * One record per searchable page: a program or course landing page, a module,
 * a lesson, or a standalone tool page. The index is generated at build time
 * from the same content files the pages render from (see buildIndex.ts), so a
 * lesson becomes searchable the moment it is added to its module.
 */

export type SearchArea = "Healthcare" | "Business" | "Public Safety" | "Hospitality" | "Academic";

export type SearchKind = "course" | "module" | "lesson" | "tool";

export interface SearchDoc {
  /** The page URL. Unique, so it doubles as the record id. */
  id: string;
  kind: SearchKind;
  title: string;
  /** Where the page sits, outermost first: ["Medical Assisting Training", "Module 7: Phlebotomy & Specimens"]. */
  crumbs: string[];
  /** One or two sentences shown under the title in results. */
  description: string;
  /** Searchable but not displayed: objectives, section headings, key terms, abbreviations. */
  keywords: string;
  area: SearchArea;
  /**
   * The home-page catalog entry this page belongs to (its href), so the
   * program grid can keep a card visible when one of its lessons matches.
   */
  catalogHref: string;
}
