// Read-only report links ("شارك تقريري"). The report is packed into the URL hash
// (/partage#r=...): the hash never reaches the server, so nothing is stored or logged.
// The link is a snapshot: it does not change when the pupil updates their results.

import type { BacInput } from "./bac";
import { streams, type StreamCode } from "@/data/streams";
import { RIASEC_LETTERS } from "@/data/riasec";
import { getSchool, type RiasecLetter } from "@/data/schools";

export type ReportData = {
  name: string | null;
  level: string | null;
  stream: StreamCode | null;
  track: string | null; // free-text stream when it is not a known code
  riasec: { code: string; top: RiasecLetter[]; percents: Record<RiasecLetter, number> } | null;
  bac: BacInput | null;
  favorites: string[];
  checklistPercent: number;
};

type Packed = {
  v: 1;
  n?: string;
  l?: string;
  s?: string;
  r?: { c: string; t: string[]; p: number[] };
  b?: [number, number, number]; // cc, regional, national
  f?: string[];
  k?: number;
};

const toBase64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function fromBase64Url(s: string): Uint8Array {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4);
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

export function encodeReport(d: ReportData): string {
  const p: Packed = { v: 1 };
  if (d.name) p.n = d.name.slice(0, 60);
  if (d.level) p.l = d.level;
  if (d.stream) p.s = d.stream;
  if (d.riasec) p.r = { c: d.riasec.code, t: d.riasec.top, p: RIASEC_LETTERS.map((l) => d.riasec!.percents[l]) };
  if (d.bac) p.b = [d.bac.cc, d.bac.regional, d.bac.national];
  if (d.favorites.length) p.f = d.favorites;
  if (d.checklistPercent) p.k = d.checklistPercent;
  return toBase64Url(new TextEncoder().encode(JSON.stringify(p)));
}

const isGrade = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 20;
const isLetter = (l: unknown): l is RiasecLetter => typeof l === "string" && (RIASEC_LETTERS as string[]).includes(l);

/** Parses and checks a shared report; anything unexpected is dropped. Null when unreadable. */
export function decodeReport(encoded: string): ReportData | null {
  let p: Packed;
  try {
    p = JSON.parse(new TextDecoder().decode(fromBase64Url(encoded)));
  } catch {
    return null;
  }
  if (!p || p.v !== 1) return null;

  const stream = typeof p.s === "string" && streams.some((s) => s.code === p.s) ? (p.s as StreamCode) : null;
  let riasec: ReportData["riasec"] = null;
  if (p.r && Array.isArray(p.r.t) && Array.isArray(p.r.p) && p.r.p.length === 6 && p.r.t.length >= 2 && p.r.t.every(isLetter)) {
    const percents = Object.fromEntries(RIASEC_LETTERS.map((l, i) => [l, Math.max(0, Math.min(100, Math.round(Number(p.r!.p[i]) || 0)))])) as Record<RiasecLetter, number>;
    riasec = { code: String(p.r.c).slice(0, 3).toUpperCase(), top: p.r.t as RiasecLetter[], percents };
  }
  const bac = Array.isArray(p.b) && p.b.length === 3 && p.b.every(isGrade) ? { cc: p.b[0], regional: p.b[1], national: p.b[2] } : null;

  return {
    name: typeof p.n === "string" ? p.n.slice(0, 60) : null,
    level: typeof p.l === "string" && ["2", "3", "4"].includes(p.l) ? p.l : null,
    stream,
    track: null,
    riasec,
    bac,
    favorites: Array.isArray(p.f) ? p.f.filter((id): id is string => typeof id === "string" && Boolean(getSchool(id))).slice(0, 30) : [],
    checklistPercent: typeof p.k === "number" ? Math.max(0, Math.min(100, Math.round(p.k))) : 0,
  };
}
