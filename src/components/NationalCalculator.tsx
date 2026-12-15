"use client";

import { useState } from "react";
import { ListChecks, Info } from "lucide-react";
import { nationalExam, COEF_NOTE } from "@/data/coefficients";
import { getStream, type StreamCode } from "@/data/streams";
import { weightedMean } from "@/lib/bac";

type Row = { name: string; coef: number; grade: number };

const parse = (raw: string, max: number) => {
  const v = parseFloat(raw.replace(",", "."));
  return Number.isNaN(v) ? NaN : Math.min(max, Math.max(0, v));
};

const cell =
  "w-full bg-white border border-slate-200 rounded-lg px-2 h-11 text-center font-black tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary";

// Works out the national exam grade from the grade and coefficient of each subject.
// Mount it with key={stream} so the rows start again when the stream changes.
export default function NationalCalculator({ stream, onApply }: { stream: StreamCode; onApply: (national: number) => void }) {
  const preset = nationalExam[stream];
  const [rows, setRows] = useState<Row[]>(() =>
    preset
      ? preset.map((s) => ({ name: s.name, coef: s.coef, grade: NaN }))
      : getStream(stream).subjects.map((name) => ({ name, coef: NaN, grade: NaN })),
  );
  const mean = weightedMean(rows);

  const update = (i: number, patch: Partial<Row>) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <details className="group bg-slate-50 border border-slate-200 rounded-2xl">
      <summary className="flex items-center gap-2 px-4 min-h-12 font-bold text-primary cursor-pointer list-none rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <ListChecks size={18} aria-hidden="true" /> احسبها من نقط المواد
        <span className="mr-auto text-slate-500 text-sm group-open:hidden">اختياري</span>
      </summary>

      <div className="px-4 pb-4">
        <p className="flex gap-2 text-xs text-slate-600 leading-relaxed mb-4">
          <Info size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
          {preset ? COEF_NOTE : "أدخل معامل كل مادة كما في المذكرة الوزارية لشعبتك (men.gov.ma)، ثم نقطتك المتوقعة."}
        </p>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-600">
              <th scope="col" className="text-right font-bold pb-2">المادة</th>
              <th scope="col" className="font-bold pb-2 w-16">المعامل</th>
              <th scope="col" className="font-bold pb-2 w-20">النقطة</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name}>
                <th scope="row" className="text-right font-bold text-slate-800 py-1.5 pl-2">{r.name}</th>
                <td className="py-1.5 px-1">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={20}
                    aria-label={`معامل ${r.name}`}
                    value={Number.isNaN(r.coef) ? "" : r.coef}
                    onChange={(e) => update(i, { coef: parse(e.target.value, 20) })}
                    className={cell}
                  />
                </td>
                <td className="py-1.5 px-1">
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={20}
                    step={0.25}
                    aria-label={`نقطة ${r.name} من 20`}
                    placeholder="—"
                    value={Number.isNaN(r.grade) ? "" : r.grade}
                    onChange={(e) => update(i, { grade: parse(e.target.value, 20) })}
                    className={cell}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          <p className="font-bold text-slate-800" aria-live="polite">
            نقطة الوطني: <span className="text-primary font-black text-xl tabular-nums">{mean === null ? "—" : mean.toFixed(2)}</span>
          </p>
          <button
            type="button"
            disabled={mean === null}
            onClick={() => mean !== null && onApply(mean)}
            className="bg-primary text-white px-4 h-11 rounded-xl font-bold cursor-pointer hover:bg-blue-900 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            استعملها في المحاكي
          </button>
        </div>
      </div>
    </details>
  );
}
