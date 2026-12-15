"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { careers } from "@/data/careers";
import { riasecProfiles, RIASEC_LETTERS } from "@/data/riasec";
import type { RiasecLetter } from "@/data/schools";
import { KEYS, useStoredJSON, type SavedRiasec } from "@/lib/storage";

const normalize = (s: string) => s.toLowerCase().replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").trim();

export default function CareerList() {
  const saved = useStoredJSON<SavedRiasec>(KEYS.riasec);
  const [query, setQuery] = useState("");
  const [letterDraft, setLetter] = useState<RiasecLetter | "all" | null>(null);
  // Starts on the pupil's main RIASEC type when the test was taken.
  const letter = letterDraft ?? saved?.top[0] ?? "all";

  const q = normalize(query);
  const results = careers
    .filter((c) => letter === "all" || c.riasec.includes(letter))
    .filter((c) => !q || normalize(`${c.name} ${c.fr} ${c.summary}`).includes(q))
    .sort((a, b) => (letter === "all" ? 0 : a.riasec.indexOf(letter as RiasecLetter) - b.riasec.indexOf(letter as RiasecLetter)));

  const chip = (active: boolean) =>
    `px-4 h-11 rounded-full border font-bold text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
      active ? "bg-primary text-white border-primary" : "bg-white text-slate-700 border-slate-200 hover:border-primary/40"
    }`;

  return (
    <div className="space-y-8">
      <section aria-label="البحث والتصفية" className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-100 shadow-xl shadow-slate-200/40 space-y-5">
        <div>
          <label htmlFor="career-search" className="block font-bold text-slate-800 mb-2">ابحث عن مهنة</label>
          <div className="relative">
            <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="career-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="مثال: مهندس، صحفي، ممرض..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-12 pl-4 py-3 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
        </div>
        <fieldset>
          <legend className="font-bold text-slate-800 mb-3">
            حسب نوع الميول {saved && <span className="text-slate-600 font-medium text-sm">(نتيجتك: <span dir="ltr">{saved.code}</span>)</span>}
          </legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setLetter("all")} aria-pressed={letter === "all"} className={chip(letter === "all")}>كل المهن</button>
            {RIASEC_LETTERS.map((l) => (
              <button key={l} type="button" onClick={() => setLetter(l)} aria-pressed={letter === l} className={chip(letter === l)}>
                {riasecProfiles[l].name.split(" ")[0]}
              </button>
            ))}
          </div>
        </fieldset>
        <p role="status" aria-live="polite" className="text-slate-600 font-bold">{results.length} {results.length >= 3 && results.length <= 10 ? "مهن" : "مهنة"}</p>
      </section>

      <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {results.map((c) => (
          <li key={c.id}>
            <Link
              href={`/metiers/${c.id}`}
              className="group h-full flex flex-col bg-white rounded-[2rem] border border-slate-100 shadow-lg shadow-slate-200/40 p-6 hover:border-primary/30 hover:shadow-xl transition-[border-color,box-shadow] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
            >
              <div className="flex gap-1.5 mb-3" aria-label="أنواع الميول">
                {c.riasec.map((l) => (
                  <span key={l} title={riasecProfiles[l].name} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100 text-xs font-bold text-slate-700" dir="ltr">
                    <span className={`w-2 h-2 rounded-full ${riasecProfiles[l].color}`} aria-hidden="true"></span>{l}
                  </span>
                ))}
              </div>
              <h2 className="font-black text-xl text-slate-900 group-hover:text-primary transition-colors">{c.name}</h2>
              <p className="text-slate-500 text-sm font-bold mb-3" dir="ltr">{c.fr}</p>
              <p className="text-slate-600 text-sm leading-relaxed flex-1">{c.summary}</p>
              <span className="inline-flex items-center gap-2 text-primary font-bold mt-5">
                المسار والمدارس <ArrowLeft size={16} aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
