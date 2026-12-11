import { Suspense } from "react";
import type { Metadata } from "next";
import SearchPage from "@/components/search/SearchPage";

export const metadata: Metadata = {
  title: "Search · BEOC Digital Skills Portal",
  description: "Search every program, course, module, and lesson on BEOC Digital.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="container-x pb-16 pt-14 text-ink-muted">Loading search…</div>}>
      <SearchPage />
    </Suspense>
  );
}
