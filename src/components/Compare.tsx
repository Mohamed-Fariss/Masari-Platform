"use client";

import Link from "next/link";
import { Scale, X } from "lucide-react";
import { MAX_COMPARE, useCompare } from "@/lib/storage";

/** Adds a school to (or removes it from) the comparison. */
export function CompareButton({ id, name }: { id: string; name: string }) {
  const { ids, toggle, full } = useCompare();
  const selected = ids.includes(id);
  const disabled = !selected && full;
  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      disabled={disabled}
      aria-pressed={selected}
      aria-label={selected ? `إزالة ${name} من المقارنة` : `إضافة ${name} إلى المقارنة`}
      title={disabled ? `يمكنك مقارنة ${MAX_COMPARE} مؤسسات على الأكثر` : undefined}
      className={`inline-flex items-center gap-2 px-3 h-11 rounded-xl border font-bold text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40 disabled:cursor-not-allowed ${
        selected ? "bg-primary/10 text-primary border-primary/30" : "bg-white text-slate-700 border-slate-200 hover:border-primary/40"
      }`}
    >
      <Scale size={16} aria-hidden="true" /> {selected ? "في المقارنة" : "قارن"}
    </button>
  );
}

/** Sticky bar shown while schools are picked for comparison. */
export function CompareBar() {
  const { ids, clear } = useCompare();
  if (ids.length === 0) return null;
  return (
    <div className="fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] xl:bottom-6 z-30 px-4 print:hidden">
      <div className="max-w-xl mx-auto bg-slate-900 text-white rounded-2xl shadow-2xl px-4 py-3 flex items-center justify-between gap-3">
        <p className="font-bold" aria-live="polite">
          {ids.length} من {MAX_COMPARE} للمقارنة
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clear}
            aria-label="إفراغ المقارنة"
            className="w-11 h-11 flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <Link
            href="/comparer"
            aria-disabled={ids.length < 2}
            className={`inline-flex items-center gap-2 px-4 h-11 rounded-xl font-bold ${ids.length < 2 ? "bg-white/20 text-white/70 pointer-events-none" : "bg-white text-slate-900 hover:bg-blue-50"}`}
          >
            <Scale size={18} aria-hidden="true" /> {ids.length < 2 ? "اختر مؤسسة أخرى" : "قارن الآن"}
          </Link>
        </div>
      </div>
    </div>
  );
}
