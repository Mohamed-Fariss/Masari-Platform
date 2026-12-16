"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn, signOut } from "next-auth/react";
import { Printer, Brain, Calculator, Bookmark, ListChecks, User, ArrowLeft, Trash2, Loader2, ShieldCheck } from "lucide-react";
import GoogleIcon from "./GoogleIcon";
import { getSchool } from "@/data/schools";
import { getStream, streamFromTrack } from "@/data/streams";
import { riasecProfiles, getPairProfile, matchSchools, RIASEC_LETTERS } from "@/data/riasec";
import { bacAverage, preselectionScore, eligibility, eligibilityMeta } from "@/lib/bac";
import { KEYS, removeKeys, useFavorites, useProfile, useStoredJSON, type SavedBac, type SavedRiasec } from "@/lib/storage";
import { useChecklist } from "./Checklist";
import ShareReport from "./ShareReport";
import type { ReportData } from "@/lib/share";

const levelLabels: Record<string, string> = {
  "2": "المستوى الإعدادي",
  "3": "المستوى الثانوي (سلك البكالوريا)",
  "4": "التعليم العالي",
};

function Card({ icon: Icon, title, action, children }: { icon: typeof Brain; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-100 shadow-lg shadow-slate-200/40 break-inside-avoid print:shadow-none print:border-slate-300">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
          <Icon className="text-primary" size={24} aria-hidden="true" /> {title}
        </h2>
        {action && <div className="print:hidden">{action}</div>}
      </div>
      {children}
    </section>
  );
}

function EmptyState({ text, href, cta, readOnly = false }: { text: string; href: string; cta: string; readOnly?: boolean }) {
  if (readOnly) return <p className="text-center py-6 text-slate-500 font-medium">{text}</p>;
  return (
    <div className="text-center py-6">
      <p className="text-slate-500 font-medium mb-4">{text}</p>
      <Link href={href} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-900 transition-colors print:hidden">
        {cta} <ArrowLeft size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

function AccountCard({ email }: { email: string | null }) {
  const [busy, setBusy] = useState(false);

  if (!email) {
    return (
      <section className="bg-primary/5 border border-primary/15 rounded-[2rem] p-6 md:p-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="font-black text-slate-900 text-lg mb-1">احفظ معلوماتك ونتائجك في حساب</h2>
          <p className="text-slate-600 font-medium">ادخل بـ Google مرة واحدة واسترجع كل شيء من أي جهاز، بدون إعادة إدخال معلوماتك.</p>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            signIn("google", { redirectTo: "/masari" }).catch(() => setBusy(false));
          }}
          className="inline-flex items-center gap-3 bg-white border-2 border-slate-200 rounded-xl px-5 py-3 font-bold text-slate-800 hover:bg-slate-50 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
        >
          {busy ? <Loader2 size={20} className="animate-spin" aria-hidden="true" /> : <GoogleIcon size={20} />} المتابعة بحساب Google
        </button>
      </section>
    );
  }

  const deleteAccount = async () => {
    if (!window.confirm("سيتم حذف حسابك وكل نتائجك المحفوظة نهائياً، ولا يمكن التراجع. هل أنت متأكد؟")) return;
    setBusy(true);
    const res = await fetch("/api/account", { method: "DELETE" }).catch(() => null);
    if (!res?.ok) {
      setBusy(false);
      window.alert("تعذر حذف الحساب. حاول مرة أخرى.");
      return;
    }
    removeKeys(Object.values(KEYS));
    await signOut({ redirectTo: "/" });
  };

  return (
    <section className="bg-white border border-slate-100 rounded-[2rem] p-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
      <p className="flex items-center gap-2 font-bold text-slate-700">
        <ShieldCheck size={20} className="text-accent" aria-hidden="true" /> معلوماتك ونتائجك محفوظة في حسابك: <span dir="ltr" className="text-slate-900">{email}</span>
      </p>
      <button type="button" onClick={deleteAccount} disabled={busy} className="inline-flex items-center gap-2 text-rose-700 font-bold text-sm hover:underline cursor-pointer disabled:opacity-60">
        <Trash2 size={16} aria-hidden="true" /> حذف حسابي نهائياً
      </button>
    </section>
  );
}

export default function Dashboard({ accountsEnabled = false }: { accountsEnabled?: boolean }) {
  const profile = useProfile();
  const riasec = useStoredJSON<SavedRiasec>(KEYS.riasec);
  const bac = useStoredJSON<SavedBac>(KEYS.bac);
  const { favorites, toggle } = useFavorites();
  const { percent } = useChecklist();

  if (profile.name === undefined) {
    return <div className="h-64" aria-busy="true"></div>;
  }

  const data: ReportData = {
    name: profile.name ?? null,
    level: profile.level ?? null,
    stream: bac?.stream ?? streamFromTrack(profile.track),
    track: profile.track ?? null,
    riasec: riasec ? { code: riasec.code, top: riasec.top, percents: riasec.percents } : null,
    bac: bac ? { cc: bac.cc, regional: bac.regional, national: bac.national } : null,
    favorites,
    checklistPercent: percent,
  };

  return <Report data={data} accountsEnabled={accountsEnabled} email={profile.account ?? null} onRemoveFavorite={toggle} />;
}

/** The report itself. Read-only (no edit links or buttons) when `onRemoveFavorite` is absent: shared links. */
export function Report({
  data,
  accountsEnabled = false,
  email = null,
  onRemoveFavorite,
}: {
  data: ReportData;
  accountsEnabled?: boolean;
  email?: string | null;
  onRemoveFavorite?: (id: string) => void;
}) {
  const readOnly = !onRemoveFavorite;
  const { riasec, bac, favorites, checklistPercent: percent } = data;

  const score = bac ? preselectionScore(bac) : null;
  const pair = riasec ? getPairProfile(riasec.top[0], riasec.top[1]) : null;
  const suggestions = riasec ? matchSchools(riasec.top, 4) : [];
  const favSchools = favorites.map(getSchool).filter((s) => s !== undefined);
  const streamCode = data.stream;
  const today = new Date().toLocaleDateString("ar-MA", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="text-slate-600 font-medium max-w-2xl">
          {readOnly
            ? "تقرير مشارك للقراءة فقط: نسخة من نتائج التلميذ(ة) يوم المشاركة. لا يمكن تعديله من هنا."
            : "هذا التقرير يجمع نتائجك المحفوظة على هذا الجهاز. شاركه مع أسرتك أو مستشار التوجيه، أو اطبعه PDF."}
        </p>
        <div className="flex flex-wrap gap-3">
        {!readOnly && <ShareReport data={data} />}
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white font-bold hover:bg-blue-900 transition-colors shadow-lg shadow-primary/30 cursor-pointer"
        >
          <Printer size={20} aria-hidden="true" /> طباعة التقرير / حفظ PDF
        </button>
        </div>
      </div>

      <p className="hidden print:block text-sm text-slate-600">تقرير مساري — {today}</p>

      {accountsEnabled && !readOnly && <AccountCard email={email} />}

      <Card icon={User} title="الملف الشخصي">
        <dl className="grid sm:grid-cols-3 gap-4">
          <div className="bg-slate-50 rounded-xl p-4">
            <dt className="text-sm text-slate-500 font-bold">الاسم</dt>
            <dd className="font-black text-slate-900 text-lg">{data.name ?? "—"}</dd>
          </div>
          <div className="bg-slate-50 rounded-xl p-4">
            <dt className="text-sm text-slate-500 font-bold">المستوى</dt>
            <dd className="font-black text-slate-900 text-lg">{(data.level && levelLabels[data.level]) ?? "—"}</dd>
          </div>
          <div className="bg-slate-50 rounded-xl p-4">
            <dt className="text-sm text-slate-500 font-bold">الشعبة</dt>
            <dd className="font-black text-slate-900 text-lg">{streamCode ? getStream(streamCode).short : data.track || "—"}</dd>
          </div>
        </dl>
      </Card>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card icon={Brain} title="الميول المهنية (RIASEC)" action={!readOnly && riasec && <Link href="/test" className="text-primary font-bold hover:underline">إعادة الاختبار</Link>}>
          {riasec ? (
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <span className="px-5 py-2 rounded-2xl bg-primary text-white text-2xl font-black tracking-[0.2em]" dir="ltr">{riasec.code}</span>
                {pair && <span className="font-black text-slate-900 text-lg">{pair.title}</span>}
              </div>
              <ul className="space-y-3">
                {RIASEC_LETTERS.map((l) => (
                  <li key={l}>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span>{riasecProfiles[l].short}</span>
                      <span className="tabular-nums text-primary">{riasec.percents[l]}%</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${riasecProfiles[l].color} rounded-full print:[print-color-adjust:exact]`} style={{ width: `${riasec.percents[l]}%` }}></div>
                    </div>
                  </li>
                ))}
              </ul>
              {suggestions.length > 0 && (
                <div>
                  <h3 className="font-bold text-slate-700 mb-2">مؤسسات تناسب ميولك:</h3>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map(({ school }) => (
                      <Link key={school.id} href={`/ecoles/${school.id}`} className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-bold text-sm">{school.fr}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <EmptyState readOnly={readOnly} text={readOnly ? "لم يُجتز اختبار الميول بعد." : "لم تجتز اختبار الميول بعد."} href="/test" cta="ابدأ الاختبار" />
          )}
        </Card>

        <Card icon={Calculator} title="النقط ونقطة الانتقاء" action={!readOnly && bac && <Link href="/simulateur" className="text-primary font-bold hover:underline">تعديل</Link>}>
          {bac && score !== null ? (
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary text-white rounded-2xl p-5 print:[print-color-adjust:exact]">
                <div className="text-blue-100 text-sm font-bold">نقطة الانتقاء</div>
                <div className="text-3xl font-black tabular-nums">{score.toFixed(2)}</div>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5">
                <div className="text-slate-500 text-sm font-bold">معدل البكالوريا</div>
                <div className="text-3xl font-black tabular-nums text-slate-900">{bacAverage(bac).toFixed(2)}</div>
              </div>
              <dl className="col-span-2 grid grid-cols-3 gap-3 text-center text-sm">
                <div><dt className="text-slate-500 font-bold">وطني</dt><dd className="font-black tabular-nums">{bac.national}</dd></div>
                <div><dt className="text-slate-500 font-bold">جهوي</dt><dd className="font-black tabular-nums">{bac.regional}</dd></div>
                <div><dt className="text-slate-500 font-bold">مراقبة مستمرة</dt><dd className="font-black tabular-nums">{bac.cc}</dd></div>
              </dl>
            </div>
          ) : (
            <EmptyState readOnly={readOnly} text={readOnly ? "لم تُحفظ النقط بعد." : "لم تحفظ نقطك بعد."} href="/simulateur" cta="افتح المحاكي" />
          )}
        </Card>
      </div>

      <Card icon={Bookmark} title={`المدارس المفضلة (${favSchools.length})`} action={!readOnly && <Link href="/ecoles" className="text-primary font-bold hover:underline">إضافة مدارس</Link>}>
        {favSchools.length === 0 ? (
          <EmptyState readOnly={readOnly} text={readOnly ? "لا توجد مدارس مفضلة بعد." : "لم تضف أي مدرسة بعد. ننصح بقائمة من 5 مدارس: طموحة، واقعية وآمنة."} href="/ecoles" cta="تصفح الدليل" />
        ) : (
          <ul className="divide-y divide-slate-100">
            {favSchools.map((s) => {
              const t = streamCode ? s.thresholds?.[streamCode] : undefined;
              const status = score !== null && t !== undefined ? eligibility(score, t) : null;
              return (
                <li key={s.id} className="py-4 flex flex-wrap items-center gap-4">
                  <Link href={`/ecoles/${s.id}`} className="flex-1 min-w-[12rem] font-black text-slate-900 hover:text-primary">
                    {s.fr} <span className="text-slate-500 font-bold text-sm">— {s.name}</span>
                  </Link>
                  <span className="text-sm font-bold text-slate-600 tabular-nums">العتبة: {t ?? "غير منشورة"}</span>
                  {status && (
                    <span className={`px-3 py-1.5 rounded-lg border text-sm font-bold ${eligibilityMeta[status].className}`}>{eligibilityMeta[status].label}</span>
                  )}
                  {onRemoveFavorite && <button
                    type="button"
                    onClick={() => onRemoveFavorite(s.id)}
                    aria-label={`إزالة ${s.fr} من المفضلة`}
                    className="p-2.5 rounded-xl text-rose-600 hover:bg-rose-50 border border-rose-100 cursor-pointer print:hidden"
                  >
                    <Trash2 size={18} aria-hidden="true" />
                  </button>}
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <Card icon={ListChecks} title="خطة العمل" action={!readOnly && <Link href="/calendrier" className="text-primary font-bold hover:underline">فتح التقويم</Link>}>
        <div className="flex justify-between font-bold text-sm text-slate-600 mb-2">
          <span>نسبة الإنجاز</span>
          <span className="tabular-nums">{percent}%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="نسبة إنجاز خطة العمل">
          <div className="h-full bg-accent rounded-full print:[print-color-adjust:exact]" style={{ width: `${percent}%` }}></div>
        </div>
      </Card>

      <p className="text-xs text-slate-500 leading-relaxed">
        هذا التقرير أداة مساعدة على التفكير وليس قراراً نهائياً. العتبات استرشادية (آخر دورة منشورة) — تأكد دائماً من cursussup.gov.ma ومن مستشار التوجيه.
      </p>
    </div>
  );
}
