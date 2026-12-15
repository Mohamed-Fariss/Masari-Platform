"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, CheckCircle2, AlertTriangle, XCircle, CircleCheck, Save, FileSearch, ArrowLeft } from "lucide-react";
import { streams, streamFromTrack, type StreamCode } from "@/data/streams";
import { schools, accessLabels } from "@/data/schools";
import { bacAverage, preselectionScore, eligibility, eligibilityMeta, mention, requiredNational, round2, type BacInput, type Eligibility } from "@/lib/bac";
import NationalCalculator from "./NationalCalculator";
import { KEYS, useProfile, useStoredJSON, writeJSON, type SavedBac } from "@/lib/storage";
import FavoriteButton from "./FavoriteButton";
import { Disclaimer } from "./PageShell";
import { DATA_DISCLAIMER } from "@/data/schools";

const DEFAULT_INPUT: BacInput = { cc: 14, regional: 13, national: 13 };

const statusIcon: Record<Eligibility, typeof CheckCircle2> = {
  eligible: CheckCircle2,
  tight: CircleCheck,
  close: AlertTriangle,
  far: XCircle,
};

function GradeField({ id, label, help, value, onChange }: { id: string; label: string; help: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold text-slate-800 mb-1">{label}</label>
      <p id={`${id}-help`} className="text-sm text-slate-500 mb-2">{help}</p>
      <div className="flex items-center gap-3">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          max={20}
          step={0.01}
          value={Number.isNaN(value) ? "" : value}
          aria-describedby={`${id}-help`}
          onChange={(e) => {
            const v = parseFloat(e.target.value.replace(",", "."));
            onChange(Number.isNaN(v) ? NaN : Math.min(20, Math.max(0, v)));
          }}
          className="w-32 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xl font-black text-primary tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
        />
        <span className="text-slate-500 font-bold">/ 20</span>
      </div>
    </div>
  );
}

export default function AdmissionSimulator() {
  const profile = useProfile();
  const saved = useStoredJSON<SavedBac>(KEYS.bac);

  const [streamDraft, setStreamDraft] = useState<StreamCode | null>(null);
  const [draft, setDraft] = useState<BacInput | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);

  const stream: StreamCode = streamDraft ?? saved?.stream ?? streamFromTrack(profile.track) ?? "SM";
  const input: BacInput = draft ?? (saved ? { cc: saved.cc, regional: saved.regional, national: saved.national } : DEFAULT_INPUT);
  const valid = [input.cc, input.regional, input.national].every((v) => !Number.isNaN(v));

  const avg = valid ? bacAverage(input) : 0;
  const score = valid ? preselectionScore(input) : 0;

  const update = (key: keyof BacInput) => (v: number) => setDraft({ ...input, [key]: v });

  const accepting = schools.filter((s) => s.streams.includes(stream));
  const withThreshold = accepting
    .filter((s) => s.thresholds?.[stream] !== undefined)
    .map((s) => {
      const threshold = s.thresholds![stream]!;
      return { school: s, threshold, status: eligibility(score, threshold), diff: round2(score - threshold) };
    })
    .sort((a, b) => b.threshold - a.threshold);
  const withoutThreshold = accepting.filter((s) => s.thresholds?.[stream] === undefined);
  const eligibleCount = withThreshold.filter((r) => r.status === "eligible" || r.status === "tight").length;

  const save = () => {
    if (!valid) return;
    writeJSON(KEYS.bac, { ...input, stream, savedAt: new Date().toISOString() } satisfies SavedBac);
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 3000);
  };

  return (
    <div className="space-y-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Inputs */}
        <section aria-labelledby="sim-inputs" className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 p-8 md:p-10 border border-slate-100 lg:sticky lg:top-24">
          <h2 id="sim-inputs" className="text-2xl font-black mb-8 flex items-center gap-3 text-slate-800">
            <Calculator className="text-primary" size={28} aria-hidden="true" /> أدخل نقطك
          </h2>

          <div className="space-y-6">
            <div>
              <label htmlFor="stream" className="block font-bold text-slate-800 mb-2">شعبة البكالوريا</label>
              <select
                id="stream"
                value={stream}
                onChange={(e) => setStreamDraft(e.target.value as StreamCode)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              >
                {streams.map((s) => (
                  <option key={s.code} value={s.code}>{s.short}</option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <GradeField id="national" label="نقطة الامتحان الوطني" help="الثانية باكالوريا (أو النقطة المتوقعة)" value={input.national} onChange={update("national")} />
              <NationalCalculator key={stream} stream={stream} onApply={update("national")} />
            </div>
            <GradeField id="regional" label="نقطة الامتحان الجهوي" help="الأولى باكالوريا" value={input.regional} onChange={update("regional")} />
            <GradeField id="cc" label="معدل المراقبة المستمرة" help="الثانية باكالوريا" value={input.cc} onChange={update("cc")} />
          </div>

          {!valid && (
            <p role="alert" className="mt-6 text-rose-700 font-bold text-sm">املأ النقط الثلاث بأرقام بين 0 و20.</p>
          )}

          <button
            type="button"
            onClick={save}
            className="w-full mt-8 bg-primary hover:bg-blue-900 text-white py-4 rounded-2xl font-black text-lg transition-colors shadow-lg shadow-primary/30 flex justify-center items-center gap-3 cursor-pointer"
          >
            <Save size={20} aria-hidden="true" /> حفظ في مساري ديالي
          </button>
          <p role="status" aria-live="polite" className="text-center text-emerald-700 font-bold text-sm mt-3 min-h-5">
            {savedFlash ? "تم الحفظ على هذا الجهاز." : ""}
          </p>
        </section>

        {/* Scores */}
        <section aria-labelledby="sim-scores" className="lg:col-span-3 space-y-6">
          <h2 id="sim-scores" className="sr-only">النتائج المحسوبة</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-primary to-blue-700 text-white rounded-[2rem] p-8 shadow-2xl shadow-primary/30">
              <div className="text-blue-100 font-bold mb-2">نقطة الانتقاء الأولي</div>
              <div className="text-5xl font-black tabular-nums">{valid ? score.toFixed(2) : "—"}</div>
              <div className="text-blue-100 text-sm mt-3 font-medium">75% وطني + 25% جهوي</div>
            </div>
            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/40">
              <div className="text-slate-500 font-bold mb-2">المعدل العام للبكالوريا</div>
              <div className="text-5xl font-black text-slate-900 tabular-nums">{valid ? avg.toFixed(2) : "—"}</div>
              <div className="text-slate-500 text-sm mt-3 font-medium">
                25% مراقبة مستمرة + 25% جهوي + 50% وطني {valid && <span className="text-primary font-bold">· ميزة: {mention(avg)}</span>}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-6 border border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <p className="font-bold text-slate-800 text-lg">
              أنت مؤهل للانتقاء الأولي في <span className="text-primary text-2xl font-black tabular-nums">{valid ? eligibleCount : 0}</span> من أصل {withThreshold.length} مؤسسات لها عتبة منشورة لشعبتك.
            </p>
            <Link href="/ecoles" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
              <FileSearch size={18} aria-hidden="true" /> كل المدارس
            </Link>
          </div>

          <Disclaimer>
            <strong>مهم:</strong> الانتقاء الأولي ليس قبولاً نهائياً — أغلب المدارس تُجري بعده مباراة كتابية أو مقابلة. {DATA_DISCLAIMER}
          </Disclaimer>
        </section>
      </div>

      {/* Results table */}
      <section aria-labelledby="sim-results" className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 p-6 md:p-10 border border-slate-100">
        <h2 id="sim-results" className="text-2xl font-black text-slate-800 mb-6">مقارنة نقطتك بعتبات المدارس (شعبة {streams.find((s) => s.code === stream)?.short})</h2>

        {withThreshold.length === 0 ? (
          <p className="text-slate-600 font-medium">لا توجد عتبات منشورة لهذه الشعبة في قاعدة بياناتنا. اطلع على المؤسسات أسفله.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {withThreshold.map(({ school, threshold, status, diff }) => {
              const meta = eligibilityMeta[status];
              const Icon = statusIcon[status];
              return (
                <li key={school.id} className="py-5 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <Link href={`/ecoles/${school.id}`} className="font-black text-lg text-slate-900 hover:text-primary">
                      {school.fr} <span className="font-bold text-slate-600 text-base">— {school.name}</span>
                    </Link>
                    <div className="text-sm text-slate-500 font-medium mt-1">{accessLabels[school.access]}</div>
                    {valid && diff < 0 && (() => {
                      const need = requiredNational(threshold, input.regional);
                      return (
                        <div className="text-sm font-bold mt-1 text-slate-700">
                          {need <= 20
                            ? <>لتبلغ العتبة تحتاج <span className="text-primary tabular-nums">{need.toFixed(2)}</span> في الوطني (مع جهوي {input.regional}).</>
                            : "لا يمكن بلوغ العتبة بنقطة الجهوي الحالية."}
                        </div>
                      );
                    })()}
                  </div>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="text-center">
                      <div className="text-xs text-slate-500 font-bold">العتبة</div>
                      <div className="font-black text-slate-900 tabular-nums">{threshold.toFixed(2)}</div>
                    </div>
                    <div className="text-center w-16">
                      <div className="text-xs text-slate-500 font-bold">الفرق</div>
                      <div className={`font-black tabular-nums ${diff >= 0 ? "text-emerald-700" : "text-rose-700"}`} dir="ltr">
                        {valid ? (diff > 0 ? `+${diff.toFixed(2)}` : diff.toFixed(2)) : "—"}
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border font-bold text-sm ${meta.className}`}>
                      <Icon size={18} aria-hidden="true" /> {meta.label}
                    </span>
                    <FavoriteButton id={school.id} name={school.fr} compact />
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {withoutThreshold.length > 0 && (
          <div className="mt-10">
            <h3 className="font-black text-slate-800 text-lg mb-4">مؤسسات أخرى تقبل شعبتك (بدون عتبة منشورة)</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {withoutThreshold.map((s) => (
                <Link
                  key={s.id}
                  href={`/ecoles/${s.id}`}
                  className="group flex items-center justify-between gap-3 p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:border-primary/30 hover:bg-white transition-colors"
                >
                  <div className="min-w-0">
                    <div className="font-black text-slate-900">{s.fr}</div>
                    <div className="text-sm text-slate-500 font-medium">{accessLabels[s.access]}</div>
                  </div>
                  <ArrowLeft size={18} className="text-slate-400 group-hover:text-primary shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
