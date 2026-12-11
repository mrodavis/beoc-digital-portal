import { buildSearchIndex } from "@/lib/search/buildIndex";

/**
 * /search-index.json — the site search index, rendered once at build time
 * and served as a static file. The search box downloads it the first time a
 * student focuses it (about 100 KB compressed).
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex());
}
