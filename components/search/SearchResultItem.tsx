import Link from "next/link";
import type { ReactNode } from "react";
import { KIND_LABEL, type SearchHit } from "@/lib/search/engine";
import type { SearchKind } from "@/lib/search/types";

const KIND_TONE: Record<SearchKind, string> = {
  course: "bg-primary-50 text-primary-700",
  module: "bg-accent-100 text-[#9A5B00]",
  lesson: "bg-[#E3F8EE] text-[#067647]",
  tool: "bg-[#EEEAFF] text-[#5B3FD9]",
};

/** Wraps the words that matched the search in <mark>. */
export function Highlight({ text, terms }: { text: string; terms: string[] }): ReactNode {
  if (!terms.length) return text;
  const set = new Set(terms.map((t) => t.toLowerCase()));
  return text.split(/([A-Za-z0-9]+)/).map((part, i) =>
    set.has(part.toLowerCase()) ? (
      <mark key={i} className="rounded-[3px] bg-accent-200/70 px-0.5 text-inherit">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function KindPill({ kind }: { kind: SearchKind }) {
  return (
    <span className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] ${KIND_TONE[kind]}`}>
      {KIND_LABEL[kind].one}
    </span>
  );
}

/** One search result. `compact` drops the description, for the dropdown. */
export default function SearchResultItem({
  hit,
  compact = false,
  active = false,
}: {
  hit: SearchHit;
  compact?: boolean;
  active?: boolean;
}) {
  return (
    <Link
      href={hit.id}
      tabIndex={compact ? -1 : undefined}
      className={`group flex gap-3 rounded-2xl px-3.5 py-3 transition-colors ${
        active ? "bg-primary-50" : "hover:bg-ink-canvas"
      } ${compact ? "" : "border border-ink-line bg-white sm:px-5 sm:py-4"}`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <KindPill kind={hit.kind} />
          <span className={`font-semibold leading-snug text-ink ${compact ? "text-[15px]" : "text-[17px]"}`}>
            <Highlight text={hit.title} terms={hit.terms} />
          </span>
        </div>
        {hit.crumbs.length > 0 && (
          <p className="mt-1 truncate text-[13px] text-ink-muted">{hit.crumbs.join(" › ")}</p>
        )}
        {!compact && hit.description && (
          <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
            <Highlight text={hit.description} terms={hit.terms} />
          </p>
        )}
      </div>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2F5BFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`mt-1 shrink-0 transition-opacity ${active ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}
