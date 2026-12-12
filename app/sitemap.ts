import type { MetadataRoute } from "next";
import { FESTS } from "@/data/fests";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    ...FESTS.map((f) => ({
      url: `${SITE_URL}/fes/${f.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
