"use client";

import { Analytics } from "@vercel/analytics/next";

// Vercel Web Analytics: page views only, no cookies. Query strings and the hash of a
// shared report (which holds the pupil's results) are never sent.
export default function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        url.search = "";
        url.hash = "";
        return { ...event, url: url.toString() };
      }}
    />
  );
}
