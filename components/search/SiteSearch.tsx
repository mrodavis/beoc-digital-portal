"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import SearchResultItem from "./SearchResultItem";
import { groupHits, KIND_LABEL } from "@/lib/search/engine";
import { useSearchEngine } from "@/lib/search/useSearchEngine";

const DROPDOWN_LIMIT = 8;

export const searchHref = (q: string) => `/search?q=${encodeURIComponent(q.trim())}`;

/**
 * The home-page search box. Results appear in a dropdown as the student
 * types, grouped into courses, modules, lessons, and tools. Arrow keys move
 * through them, Enter opens one, and Enter with nothing selected (or the
 * Search button) opens the full results page.
 */
export default function SiteSearch({
  value,
  onChange,
  placeholder = "Search courses and lessons (try Excel or phlebotomy)",
}: {
  value: string;
  onChange: (q: string) => void;
  placeholder?: string;
}) {
  const router = useRouter();
  const { engine, status, ensure } = useSearchEngine();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const q = value.trim();
  const response = useMemo(() => (engine ? engine.search(q) : { hits: [], loose: false }), [engine, q]);
  const groups = useMemo(() => groupHits(response.hits.slice(0, DROPDOWN_LIMIT)), [response]);
  const flat = useMemo(() => groups.flatMap((g) => g.hits), [groups]);

  useEffect(() => setActive(-1), [q]);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const showPanel = open && q.length >= 2;
  const optionId = (i: number) => `${listId}-opt-${i}`;

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(flat.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(-1, i - 1));
    } else if (e.key === "Escape") {
      // A search input clears itself on Escape; the first press should only
      // close the dropdown and keep the filtered program grid on screen.
      if (showPanel) {
        e.preventDefault();
        setOpen(false);
      } else onChange("");
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (showPanel && active >= 0 && flat[active]) router.push(flat[active].id);
    else if (q) router.push(searchHref(q));
  }

  let index = -1;

  return (
    <div ref={wrapRef} className="relative max-w-[640px] scroll-mt-24">
      <form
        role="search"
        onSubmit={onSubmit}
        className="flex gap-2 rounded-[18px] border border-ink-line bg-white p-2 shadow-[0_12px_30px_-18px_rgba(11,27,51,0.35)]"
      >
        <label htmlFor="site-search" className="sr-only">
          Search courses and lessons
        </label>
        <input
          id="site-search"
          type="search"
          autoComplete="off"
          spellCheck={false}
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showPanel && active >= 0 ? optionId(active) : undefined}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          onFocus={() => {
            ensure();
            setOpen(true);
            // Lift the box toward the top of the screen so the results have
            // room below it, especially on phones once the keyboard opens.
            const box = wrapRef.current;
            if (box && box.getBoundingClientRect().top > window.innerHeight * 0.35) {
              box.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
          onPointerEnter={ensure}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-3 text-[15px] text-ink outline-none placeholder:text-ink-muted [&::-webkit-search-cancel-button]:hidden"
        />
        <button type="submit" className="rounded-xl bg-primary-600 px-5 py-3 font-semibold text-white hover:bg-primary-700">
          Search
        </button>
      </form>

      {showPanel && (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-40 max-h-[min(70vh,560px)] overflow-y-auto rounded-[20px] border border-ink-line bg-white p-2 shadow-[0_24px_60px_-24px_rgba(11,27,51,0.45)]">
          {status !== "ready" ? (
            <p className="px-4 py-5 text-[15px] text-ink-muted" role="status">
              {status === "error" ? "Search couldn't load. Check your connection and try again." : "Loading search…"}
            </p>
          ) : flat.length === 0 ? (
            <div className="px-4 py-5" role="status">
              <p className="font-semibold text-ink">No matches for “{q}”.</p>
              <p className="mt-1 text-[15px] text-ink-muted">Try a course or topic, like Excel, phlebotomy, or ICD-10.</p>
            </div>
          ) : (
            <>
              {response.loose && (
                <p className="px-3.5 pb-1 pt-2 text-[13px] text-ink-muted">No page matches every word. Showing close matches.</p>
              )}
              <ul id={listId} role="listbox" aria-label="Search results">
                {groups.map((g) => (
                  <li key={g.kind} role="presentation">
                    <p className="px-3.5 pb-1 pt-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                      {KIND_LABEL[g.kind].group}
                    </p>
                    <ul role="presentation">
                      {g.hits.map((hit) => {
                        index += 1;
                        const i = index;
                        return (
                          <li
                            key={hit.id}
                            id={optionId(i)}
                            role="option"
                            aria-selected={i === active}
                            onPointerMove={() => setActive(i)}
                          >
                            <SearchResultItem hit={hit} compact active={i === active} />
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
              <a
                href={searchHref(q)}
                onClick={(e) => {
                  e.preventDefault();
                  router.push(searchHref(q));
                }}
                className="mt-1 flex items-center justify-between gap-3 rounded-2xl border-t border-ink-line px-3.5 py-3.5 text-[15px] font-semibold text-primary-600 hover:bg-primary-50"
              >
                See all {response.hits.length} {response.hits.length === 1 ? "result" : "results"} for “{q}”
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </>
          )}
        </div>
      )}
    </div>
  );
}
