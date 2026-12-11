"use client";

import { useCallback, useEffect, useState } from "react";
import { loadSearchEngine, type SearchEngine } from "./engine";

export type EngineStatus = "idle" | "loading" | "ready" | "error";

/**
 * Loads the search engine on demand. Pass `eager` to start loading on mount;
 * otherwise call `ensure()` (for example on focus) when search is about to be
 * used. Every caller shares one download.
 */
export function useSearchEngine(eager = false) {
  const [engine, setEngine] = useState<SearchEngine | null>(null);
  const [status, setStatus] = useState<EngineStatus>("idle");

  const ensure = useCallback(() => {
    if (engine) return;
    setStatus((s) => (s === "ready" ? s : "loading"));
    loadSearchEngine()
      .then((e) => {
        setEngine(e);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [engine]);

  useEffect(() => {
    if (eager) ensure();
  }, [eager, ensure]);

  return { engine, status, ensure };
}
