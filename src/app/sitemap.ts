import type { MetadataRoute } from "next";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const coreRoutes = [
    "",
    "/carlos-eden-lingan-borja/",
    "/calculator/",
    "/scanners/",
    "/guides/",
    "/privacy-policy/",
    "/terms-of-service/",
    "/affiliate-disclosure/",
    "/legal-notice/",
    "/contact/",
  ];

  const entries: MetadataRoute.Sitemap = coreRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const c of CLUSTERS) {
    entries.push({
      url: `${SITE_URL}/category/${c.id}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    });
  }

  const articles = getAllArticleIndex();
  for (const a of articles) {
    entries.push({
      url: `${SITE_URL}/${a.slug}/`,
      lastModified: a.updatedAt ? new Date(a.updatedAt) : now,
      changeFrequency: "monthly",
      priority: a.type === "transactional" ? 0.7 : 0.65,
    });
  }

  return entries;
}
