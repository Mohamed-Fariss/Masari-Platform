"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { checklist } from "@/data/calendar";
import { KEYS, useStoredJSON, writeJSON } from "@/lib/storage";

export function useChecklist() {
  const stored = useStoredJSON<string[]>(KEYS.checklist);
  const done = stored ?? [];
  const toggle = (id: string) => writeJSON(KEYS.checklist, done.includes(id) ? done.filter((x) => x !== id) : [...done, id]);
  const percent = Math.round((done.filter((id) => checklist.some((c) => c.id === id)).length / checklist.length) * 100);
  return { done, toggle, percent };
}

export default function Checklist() {
  const { done, toggle, percent } = useChecklist();
  const phases = Array.from(new Set(checklist.map((c) => c.phase)));

  return (
    <section aria-labelledby="checklist-title" className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/40">
      <h2 id="checklist-title" className="text-2xl font-black text-slate-800 mb-2">خطة العمل ديالي</h2>
      <p className="text-slate-500 font-medium mb-6">علّم على كل خطوة أنجزتها. يُحفظ تقدمك على هذا الجهاز.</p>

      <div className="mb-8">
        <div className="flex justify-between font-bold text-sm text-slate-600 mb-2">
          <span>التقدم</span>
          <span className="tabular-nums">{percent}%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="تقدم خطة العمل">
          <div className="h-full bg-accent rounded-full transition-[width] duration-500" style={{ width: `${percent}%` }}></div>
        </div>
      </div>

      <div className="space-y-6">
        {phases.map((phase) => (
          <fieldset key={phase}>
            <legend className="font-black text-primary mb-3">{phase}</legend>
            <ul className="space-y-2">
              {checklist
                .filter((c) => c.phase === phase)
                .map((c) => {
                  const checked = done.includes(c.id);
                  const Icon = checked ? CheckCircle2 : Circle;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggle(c.id)}
                        className={`w-full flex items-center gap-3 text-right p-3 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          checked ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-slate-50 border-slate-100 text-slate-700 hover:border-primary/30"
                        }`}
                      >
                        <Icon size={22} className={checked ? "text-emerald-600 shrink-0" : "text-slate-400 shrink-0"} aria-hidden="true" />
                        <span className={`font-bold ${checked ? "line-through decoration-emerald-400" : ""}`}>{c.text}</span>
                      </button>
                    </li>
                  );
                })}
            </ul>
          </fieldset>
        ))}
      </div>
    </section>
  );
}
