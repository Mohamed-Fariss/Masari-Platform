"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Plus, X, ExternalLink, Scale } from "lucide-react";
import { schools, getSchool, domains, accessLabels, type School } from "@/data/schools";
import { getStream, streamFromTrack, type StreamCode } from "@/data/streams";
import { KEYS, MAX_COMPARE, openProfile, useCompare, useProfile, useStoredJSON, type SavedBac } from "@/lib/storage";
import ThresholdChip from "./ThresholdChip";
import ThresholdSource from "./ThresholdSource";

type RowDef = { label: string; render: (s: School) => ReactNode };

export default function SchoolComparison() {
  const { ids, toggle } = useCompare();
  const profile = useProfile();
  const saved = useStoredJSON<SavedBac>(KEYS.bac);
  const stream: StreamCode | null = saved?.stream ?? streamFromTrack(profile.track);
  const picked = ids.map(getSchool).filter((s): s is School => Boolean(s));
  const others = schools.filter((s) => !ids.includes(s.id));

  const rows: RowDef[] = [
    { label: "المجال", render: (s) => domains.find((d) => d.id === s.domain)?.label },
    { label: "القطاع", render: (s) => (s.sector === "public" ? "عمومي" : "خاص / شراكة") },
    { label: "طريقة الولوج", render: (s) => accessLabels[s.access] },
    {
      label: stream ? `العتبة لشعبة ${getStream(stream).short}` : "العتبة",
      render: (s) => {
        if (!stream)
          return (
            <button type="button" onClick={() => openProfile()} className="text-primary font-bold hover:underline cursor-pointer min-h-11">
              حدد شعبتك
            </button>
          );
        if (!s.streams.includes(stream)) return <span className="text-rose-700 font-bold">لا تقبل شعبتك</span>;
        const t = s.thresholds?.[stream];
        return t === undefined ? <span className="text-slate-500">غير منشورة</span> : <ThresholdChip threshold={t} stream={stream} />;
      },
    },
    { label: "طريقة الانتقاء", render: (s) => <ul className="list-disc pr-4 space-y-1">{s.selection.map((x) => <li key={x}>{x}</li>)}</ul> },
    { label: "مدة التكوين", render: (s) => s.duration },
    { label: "الشهادة", render: (s) => s.diploma },
    { label: "عدد المقاعد", render: (s) => (s.places ? <span className="tabular-nums">{s.places.toLocaleString("fr-MA")}</span> : <span className="text-slate-500">—</span>) },
    { label: "المدن", render: (s) => s.cities.join("، ") },
    { label: "الشعب المقبولة", render: (s) => s.streams.map((c) => getStream(c).short).join("، ") },
    { label: "مهن", render: (s) => s.careers.slice(0, 5).join("، ") },
    { label: "مصدر العتبة", render: (s) => (s.thresholdSource ? <ThresholdSource source={s.thresholdSource} /> : <span className="text-slate-500">—</span>) },
    {
      label: "الموقع الرسمي",
      render: (s) =>
        s.link ? (
          <a href={s.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary font-bold hover:underline" dir="ltr">
            <ExternalLink size={14} aria-hidden="true" /> {s.link.label}
          </a>
        ) : (
          "—"
        ),
    },
  ];

  const addSelect =
    picked.length < MAX_COMPARE ? (
      <label className="flex items-center gap-2 bg-white border border-dashed border-slate-300 rounded-2xl px-4 h-12">
        <Plus size={18} className="text-primary shrink-0" aria-hidden="true" />
        <span className="sr-only">أضف مؤسسة إلى المقارنة</span>
        <select
          value=""
          onChange={(e) => e.target.value && toggle(e.target.value)}
          className="w-full bg-transparent font-bold text-slate-800 focus:outline-none cursor-pointer"
        >
          <option value="">أضف مؤسسة...</option>
          {others.map((s) => (
            <option key={s.id} value={s.id}>{s.fr} — {s.name}</option>
          ))}
        </select>
      </label>
    ) : null;

  if (picked.length === 0) {
    return (
      <div className="bg-white rounded-[2rem] p-10 md:p-12 text-center border border-slate-100 max-w-xl mx-auto space-y-6">
        <Scale size={48} className="mx-auto text-slate-300" aria-hidden="true" />
        <p className="font-black text-xl text-slate-800">اختر مؤسستين أو ثلاثاً للمقارنة</p>
        <p className="text-slate-600">اضغط «قارن» في دليل المدارس، أو اختر من هنا مباشرة.</p>
        {addSelect}
        <Link href="/ecoles" className="inline-flex items-center justify-center px-6 h-12 rounded-xl bg-primary text-white font-bold">دليل المدارس</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm md:text-base">
          <caption className="sr-only">مقارنة بين المؤسسات المختارة</caption>
          <thead>
            <tr className="border-b border-slate-100">
              <td className="p-4 w-40"></td>
              {picked.map((s) => (
                <th key={s.id} scope="col" className="p-4 text-right align-top">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/ecoles/${s.id}`} className="hover:text-primary">
                      <span className="block font-black text-xl text-slate-900" dir="ltr">{s.fr}</span>
                      <span className="block font-bold text-slate-600 text-sm">{s.name}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggle(s.id)}
                      aria-label={`إزالة ${s.fr} من المقارنة`}
                      className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-slate-100 last:border-0 align-top">
                <th scope="row" className="p-4 text-right font-bold text-slate-600 bg-slate-50/60">{r.label}</th>
                {picked.map((s) => (
                  <td key={s.id} className="p-4 text-slate-800 font-medium leading-relaxed">{r.render(s)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {addSelect && <div className="max-w-md">{addSelect}</div>}
    </div>
  );
}
