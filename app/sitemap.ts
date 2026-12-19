import { INDUSTRY_PAGES } from "@/lib/content";
import { guides, pathFor } from "@/lib/guides";
import { live, origin } from "@/lib/seo";
export default function sitemap() {
  if (!live) return [];
  return [
    ...[
      "/",
      "/services",
      "/industries",
      "/about",
      "/case-studies",
      "/contact",
      "/resources",
      "/solutions",
      "/privacy",
      "/live-demos",
      ...INDUSTRY_PAGES.map((i) => "/industries/" + i.slug),
    ].map((path) => ({ url: origin + path })),
    ...guides.map((g) => ({
      url: origin + pathFor(g),
      lastModified: g.updated || g.article?.published,
    })),
  ];
}
