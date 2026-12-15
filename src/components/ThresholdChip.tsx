"use client";

import { CheckCircle2, CircleCheck, AlertTriangle, XCircle, type LucideIcon } from "lucide-react";
import type { StreamCode } from "@/data/streams";
import { eligibility, preselectionScore, type Eligibility } from "@/lib/bac";
import { KEYS, useStoredJSON, type SavedBac } from "@/lib/storage";

const view: Record<Eligibility, { label: string; icon: LucideIcon; className: string }> = {
  eligible: { label: "مؤهل", icon: CheckCircle2, className: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  tight: { label: "بهامش ضيق", icon: CircleCheck, className: "bg-lime-50 text-lime-800 border-lime-200" },
  close: { label: "قريب", icon: AlertTriangle, className: "bg-amber-50 text-amber-800 border-amber-200" },
  far: { label: "بعيد", icon: XCircle, className: "bg-rose-50 text-rose-800 border-rose-200" },
};

/** The school's threshold for the stream; coloured with a status when the pupil saved grades for that stream. */
export default function ThresholdChip({ threshold, stream }: { threshold: number; stream: StreamCode }) {
  const saved = useStoredJSON<SavedBac>(KEYS.bac);
  const score = saved && saved.stream === stream ? preselectionScore(saved) : null;

  if (score === null) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-800 text-sm font-bold">
        عتبة شعبتك <span className="tabular-nums">{threshold.toFixed(2)}</span>
      </span>
    );
  }

  const status = eligibility(score, threshold);
  const v = view[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-bold ${v.className}`}
      title={`نقطتك ${score.toFixed(2)} — العتبة ${threshold.toFixed(2)}`}
    >
      <v.icon size={16} aria-hidden="true" /> {v.label} · العتبة <span className="tabular-nums">{threshold.toFixed(2)}</span>
    </span>
  );
}
