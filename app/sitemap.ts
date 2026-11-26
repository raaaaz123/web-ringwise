import type { MetadataRoute } from "next";
import { FEATURES, GUIDES } from "@/lib/content";
import { SITE_URL, UPDATED } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string, priority: number) => ({ url: SITE_URL + path, lastModified: UPDATED, priority });
  return [
    at("/", 1),
    ...FEATURES.map((f) => at(`/${f.slug}/`, 0.9)),
    at("/learn/", 0.8),
    ...GUIDES.map((g) => at(`/learn/${g.slug}/`, 0.7)),
    at("/android/", 0.5),
    at("/support/", 0.4),
    at("/privacy/", 0.3),
    at("/terms/", 0.3),
  ];
}
