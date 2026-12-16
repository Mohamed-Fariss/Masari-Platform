import type { MetadataRoute } from "next";
import { schools } from "@/data/schools";
import { careers } from "@/data/careers";
import { SITE_URL } from "@/lib/seo";

// Public pages only: the personal report (/masari) and shared reports stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("", 1),
    page("/simulateur", 0.9),
    page("/ecoles", 0.9),
    page("/test", 0.8),
    page("/metiers", 0.8),
    page("/aides", 0.8),
    page("/calendrier", 0.8),
    page("/analyse", 0.6),
    page("/comparer", 0.5),
    page("/confidentialite", 0.2),
    ...schools.map((s) => page(`/ecoles/${s.id}`, 0.7)),
    ...careers.map((c) => page(`/metiers/${c.id}`, 0.6)),
  ];
}
