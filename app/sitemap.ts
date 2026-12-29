import type { MetadataRoute } from "next";
import { FESTS } from "@/data/fests";
import { allArticles, articlesOf } from "@/lib/articles";
import { ARTISTS, MONTHS, PREFS, TYPES } from "@/lib/lists";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/compare`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/tickets`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/guide`, changeFrequency: "monthly", priority: 0.6 },
    ...allArticles().map((x) => ({
      url: `${SITE_URL}${x.url}`,
      lastModified: x.updatedAt,
      changeFrequency: "monthly" as const,
      priority: x.kind === "fes" ? 0.7 : 0.6,
    })),
    ...(["news", "feature"] as const)
      .filter((k) => articlesOf(k).length > 0)
      .map((k) => ({ url: `${SITE_URL}/${k}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...PREFS.map((p) => ({ url: `${SITE_URL}/area/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...MONTHS.map((m) => ({ url: `${SITE_URL}/month/${m.month}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...TYPES.map((t) => ({ url: `${SITE_URL}/type/${t.slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/artist`, changeFrequency: "weekly" as const, priority: 0.5 },
    ...ARTISTS.map((a) => ({
      url: `${SITE_URL}/artist/${encodeURIComponent(a.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...FESTS.map((f) => ({
      url: `${SITE_URL}/fes/${f.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
