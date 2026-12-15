// Moroccan baccalaureate formulas.
// Bac general average: 25% continuous assessment + 25% regional exam + 50% national exam.
// Pre-selection score used by most post-bac schools: 75% national + 25% regional.

export type BacInput = {
  cc: number; // contrôle continu (2e année bac)
  regional: number; // examen régional (1re année bac)
  national: number; // examen national (2e année bac)
};

export const round2 = (n: number) => Math.round(n * 100) / 100;

export function bacAverage({ cc, regional, national }: BacInput): number {
  return round2(0.25 * cc + 0.25 * regional + 0.5 * national);
}

export function preselectionScore({ regional, national }: BacInput): number {
  return round2(0.75 * national + 0.25 * regional);
}

/** National exam grade needed to reach `threshold`, given the regional grade (rounded up to 0.01). */
export function requiredNational(threshold: number, regional: number): number {
  return Math.ceil(((threshold - 0.25 * regional) / 0.75) * 100 - 1e-9) / 100;
}

/** Weighted mean of the subjects that have both a grade and a coefficient; null when none has. */
export function weightedMean(rows: { grade: number; coef: number }[]): number | null {
  const filled = rows.filter((r) => !Number.isNaN(r.grade) && !Number.isNaN(r.coef) && r.coef > 0);
  const total = filled.reduce((s, r) => s + r.coef, 0);
  if (total === 0) return null;
  return round2(filled.reduce((s, r) => s + r.grade * r.coef, 0) / total);
}

export type Eligibility ="eligible" | "tight" | "close" | "far";

// eligible: comfortably above; tight: just above; close: up to 1 point below; far: more than 1 below.
export function eligibility(score: number, threshold: number): Eligibility {
  const diff = score - threshold;
  if (diff >= 0.5) return "eligible";
  if (diff >= 0) return "tight";
  if (diff >= -1) return "close";
  return "far";
}

export const eligibilityMeta: Record<Eligibility, { label: string; className: string }> = {
  eligible: { label: "مؤهل للانتقاء الأولي", className: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  tight: { label: "مؤهل بهامش ضيق", className: "bg-lime-50 text-lime-800 border-lime-200" },
  close: { label: "قريب من العتبة", className: "bg-amber-50 text-amber-800 border-amber-200" },
  far: { label: "بعيد عن العتبة", className: "bg-rose-50 text-rose-800 border-rose-200" },
};

export function mention(avg: number): string {
  if (avg >= 16) return "حسن جداً";
  if (avg >= 14) return "حسن";
  if (avg >= 12) return "مستحسن";
  if (avg >= 10) return "مقبول";
  return "غير ناجح";
}
