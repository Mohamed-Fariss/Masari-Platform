import { ExternalLink, ShieldAlert, ShieldCheck } from "lucide-react";
import type { School } from "@/data/schools";

/** Where a school's thresholds come from, and whether a second source agreed. */
export default function ThresholdSource({ source }: { source: NonNullable<School["thresholdSource"]> }) {
  const Icon = source.confirmed ? ShieldCheck : ShieldAlert;
  return (
    <p className={`flex items-start gap-2 text-sm leading-relaxed ${source.confirmed ? "text-slate-700" : "text-amber-900"}`}>
      <Icon size={16} className={`shrink-0 mt-0.5 ${source.confirmed ? "text-emerald-600" : "text-amber-600"}`} aria-hidden="true" />
      <span>
        المصدر:{" "}
        {source.url ? (
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2 hover:text-primary" dir="ltr">
            {source.label} <ExternalLink size={12} className="inline" aria-hidden="true" />
          </a>
        ) : (
          <span className="font-bold" dir="ltr">{source.label}</span>
        )}{" "}
        (دورة {source.year}).{" "}
        {source.confirmed ? "مطابقة لمصدر ثانٍ." : "لم نجد مصدراً ثانياً يؤكدها: تعامل معها بحذر."}
      </span>
    </p>
  );
}
