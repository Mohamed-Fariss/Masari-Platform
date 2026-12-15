"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, MapPin, Clock, ArrowLeft, SearchX } from "lucide-react";
import { schools, domains, accessLabels, type DomainId, type AccessType } from "@/data/schools";
import { streams, streamFromTrack, type StreamCode } from "@/data/streams";
import { useFavorites, useProfile } from "@/lib/storage";
import FavoriteButton from "./FavoriteButton";
import ThresholdChip from "./ThresholdChip";
import { CompareBar, CompareButton } from "./Compare";

// "All university towns", "several towns"...: such schools are kept whatever town is picked.
const isGenericCity = (c: string) => /جميع|متعددة|أخرى/.test(c);
const allCities = Array.from(new Set(schools.flatMap((s) => s.cities).filter((c) => !isGenericCity(c)))).sort((a, b) => a.localeCompare(b, "ar"));

const normalize = (s: string) => s.toLowerCase().replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").trim();

export default function SchoolCatalogue() {
  const profile = useProfile();
  const { favorites } = useFavorites();
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<DomainId | "all">("all");
  const [streamDraft, setStreamDraft] = useState<StreamCode | "all" | null>(null);
  const [access, setAccess] = useState<AccessType | "all">("all");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [city, setCity] = useState("all");

  const stream = streamDraft ?? streamFromTrack(profile.track) ?? "all";

  const q = normalize(query);
  const results = schools.filter((s) => {
    if (domain !== "all" && s.domain !== domain) return false;
    if (stream !== "all" && !s.streams.includes(stream)) return false;
    if (access !== "all" && s.access !== access) return false;
    if (onlyFavorites && !favorites.includes(s.id)) return false;
    if (city !== "all" && !s.cities.includes(city) && !s.cities.some(isGenericCity)) return false;
    if (q && !normalize(`${s.name} ${s.fr} ${s.summary} ${s.careers.join(" ")} ${s.cities.join(" ")}`).includes(q)) return false;
    return true;
  });

  const reset = () => {
    setQuery("");
    setDomain("all");
    setStreamDraft("all");
    setAccess("all");
    setOnlyFavorites(false);
    setCity("all");
  };

  const selectClass =
    "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary";

  return (
    <div className="space-y-8">
      <section aria-label="البحث والتصفية" className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-100 shadow-xl shadow-slate-200/40 space-y-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="school-search" className="block font-bold text-slate-800 mb-2">ابحث عن مدرسة، مدينة أو مهنة</label>
            <div className="relative">
              <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                id="school-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="مثال: ENSA، طبيب، مراكش..."
                className={`${selectClass} pr-12`}
              />
            </div>
          </div>
          <div>
            <label htmlFor="filter-stream" className="block font-bold text-slate-800 mb-2">شعبتي</label>
            <select id="filter-stream" value={stream} onChange={(e) => setStreamDraft(e.target.value as StreamCode | "all")} className={selectClass}>
              <option value="all">كل الشعب</option>
              {streams.map((s) => (
                <option key={s.code} value={s.code}>{s.short}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-city" className="block font-bold text-slate-800 mb-2">المدينة</label>
            <select id="filter-city" value={city} onChange={(e) => setCity(e.target.value)} className={selectClass}>
              <option value="all">كل المدن</option>
              {allCities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-access" className="block font-bold text-slate-800 mb-2">طريقة الولوج</label>
            <select id="filter-access" value={access} onChange={(e) => setAccess(e.target.value as AccessType | "all")} className={selectClass}>
              <option value="all">الكل</option>
              {(Object.keys(accessLabels) as AccessType[]).map((a) => (
                <option key={a} value={a}>{accessLabels[a]}</option>
              ))}
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="font-bold text-slate-800 mb-3">المجال</legend>
          <div className="flex flex-wrap gap-2">
            {[{ id: "all" as const, label: "كل المجالات" }, ...domains].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDomain(d.id)}
                aria-pressed={domain === d.id}
                className={`px-4 py-2 rounded-full border font-bold text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  domain === d.id ? "bg-primary text-white border-primary" : "bg-white text-slate-700 border-slate-200 hover:border-primary/40"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-3 font-bold text-slate-700 cursor-pointer">
            <input type="checkbox" checked={onlyFavorites} onChange={(e) => setOnlyFavorites(e.target.checked)} className="w-5 h-5 accent-primary" />
            مدارسي المفضلة فقط ({favorites.length})
          </label>
          <p role="status" aria-live="polite" className="text-slate-600 font-bold">{results.length} مؤسسة</p>
        </div>
      </section>

      {results.length === 0 ? (
        <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-100">
          <SearchX size={48} className="mx-auto text-slate-300 mb-4" aria-hidden="true" />
          <p className="font-black text-xl text-slate-700 mb-2">لا توجد نتائج</p>
          <p className="text-slate-500 mb-6">جرب كلمات أخرى أو أزل بعض المرشحات.</p>
          <button type="button" onClick={reset} className="px-6 py-3 rounded-xl bg-primary text-white font-bold cursor-pointer">إعادة تعيين المرشحات</button>
        </div>
      ) : (
        <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {results.map((s) => {
            const threshold = stream !== "all" ? s.thresholds?.[stream] : undefined;
            return (
              <li key={s.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-lg shadow-slate-200/40 p-6 flex flex-col hover:border-primary/30 hover:shadow-xl transition-all">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold">{domains.find((d) => d.id === s.domain)?.label}</span>
                      {s.sector === "private" && <span className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-800 text-xs font-bold">خاص / شراكة</span>}
                    </div>
                    <h2 className="font-black text-xl text-slate-900">{s.fr}</h2>
                    <p className="text-slate-600 font-bold text-sm">{s.name}</p>
                  </div>
                  <FavoriteButton id={s.id} name={s.fr} compact />
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">{s.summary}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600 font-medium mb-5">
                  <span className="inline-flex items-center gap-1.5"><Clock size={16} className="text-secondary" aria-hidden="true" /> {s.duration}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin size={16} className="text-secondary" aria-hidden="true" /> {s.cities.length > 3 ? `${s.cities.slice(0, 3).join("، ")} +${s.cities.length - 3}` : s.cities.join("، ")}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-sm text-slate-600 font-bold">{accessLabels[s.access]}</span>
                  {threshold !== undefined && stream !== "all" && <ThresholdChip threshold={threshold} stream={stream} />}
                </div>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <CompareButton id={s.id} name={s.fr} />
                  <Link href={`/ecoles/${s.id}`} className="inline-flex items-center gap-2 px-4 h-11 rounded-xl bg-primary text-white font-bold hover:bg-blue-900 transition-colors">
                    التفاصيل <ArrowLeft size={16} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <CompareBar />
    </div>
  );
}
