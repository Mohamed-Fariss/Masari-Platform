"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { encodeReport, type ReportData } from "@/lib/share";

/** "شارك تقريري": a read-only link holding a snapshot of the report (in the URL hash). */
export default function ShareReport({ data }: { data: ReportData }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}/partage#r=${encodeReport(data)}`;
    const text = "تقريري في مساري: الميول، النقط والمدارس التي اخترتها.";
    if (navigator.share) {
      try {
        await navigator.share({ title: "تقرير مساري", text, url });
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return; // closed by the user
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      window.prompt("انسخ هذا الرابط:", url);
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-primary/20 text-primary font-bold hover:bg-primary/5 transition-colors cursor-pointer"
    >
      {copied ? <Check size={20} aria-hidden="true" /> : <Share2 size={20} aria-hidden="true" />}
      <span aria-live="polite">{copied ? "تم نسخ الرابط" : "شارك تقريري"}</span>
    </button>
  );
}
