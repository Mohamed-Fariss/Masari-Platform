import type { Metadata } from "next";

// Public address of the site: used for absolute links in the sitemap, Open Graph and shared reports.
// Set NEXT_PUBLIC_SITE_URL in Vercel when a custom domain is added.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://masari-platform-delta.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "مساري";

/** Page metadata with matching Open Graph / Twitter tags and a canonical URL. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, locale: "ar_MA", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
