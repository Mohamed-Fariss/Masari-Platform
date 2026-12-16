import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, CheckCircle2, ExternalLink, Route, Sparkles, Wallet } from "lucide-react";
import PageShell from "@/components/PageShell";
import { careers, getCareer } from "@/data/careers";
import { getSchool, accessLabels, type School } from "@/data/schools";
import { riasecProfiles } from "@/data/riasec";

export const dynamicParams = false;

export function generateStaticParams() {
  return careers.map((c) => ({ id: c.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const career = getCareer(id);
  if (!career) return {};
  return pageMeta({ title: `${career.name} — المهام والمسار والمدارس | مساري`, description: career.summary, path: `/metiers/${career.id}` });
}

export default async function CareerPage({ params }: Props) {
  const { id } = await params;
  const career = getCareer(id);
  if (!career) notFound();
  const schools = career.schools.map(getSchool).filter((s): s is School => Boolean(s));

  return (
    <PageShell badge="دليل المهن" icon={Briefcase} title={career.name} subtitle={career.summary}>
      <div className="space-y-8">
        <Link href="/metiers" className="inline-flex items-center gap-2 text-primary font-bold hover:underline min-h-11">
          <ArrowRight size={18} aria-hidden="true" /> كل المهن
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          <section aria-labelledby="tasks" className="bg-white rounded-[2.5rem] p-8 border border-slate-100">
            <h2 id="tasks" className="text-2xl font-black text-slate-800 mb-6">ماذا يفعل؟</h2>
            <ul className="space-y-3">
              {career.tasks.map((t) => (
                <li key={t} className="flex gap-3 font-medium text-slate-700">
                  <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="qualities" className="bg-white rounded-[2.5rem] p-8 border border-slate-100">
            <h2 id="qualities" className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2"><Sparkles size={22} className="text-secondary" aria-hidden="true" /> صفات تساعدك</h2>
            <ul className="flex flex-wrap gap-2 mb-8">
              {career.qualities.map((q) => (
                <li key={q} className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 font-bold text-slate-700">{q}</li>
              ))}
            </ul>
            <h3 className="font-bold text-slate-600 mb-3">يناسب أكثر الميول:</h3>
            <ul className="flex flex-wrap gap-2">
              {career.riasec.map((l) => (
                <li key={l} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100 text-sm font-bold text-slate-700">
                  <span className={`w-3 h-3 rounded-full ${riasecProfiles[l].color}`} aria-hidden="true"></span> {riasecProfiles[l].name}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="path" className="bg-slate-900 text-white rounded-[2.5rem] p-8">
          <h2 id="path" className="text-2xl font-black mb-4 flex items-center gap-2"><Route size={22} className="text-secondary" aria-hidden="true" /> المسار الدراسي</h2>
          <p className="text-lg font-medium leading-relaxed text-slate-200">{career.path}</p>
        </section>

        <section aria-labelledby="salary" className="bg-white rounded-[2.5rem] p-8 border border-slate-100">
          <h2 id="salary" className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-2"><Wallet size={22} className="text-primary" aria-hidden="true" /> الأجر عند البداية</h2>
          {career.salary ? (
            <>
              <p className="text-lg font-bold text-slate-800 leading-relaxed mb-3">{career.salary.text}</p>
              <p className="text-sm text-slate-600">
                تقدير من{" "}
                <a href={career.salary.source.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2 hover:text-primary" dir="ltr">
                  {career.salary.source.label} <ExternalLink size={12} className="inline" aria-hidden="true" />
                </a>
                . الأجور تختلف حسب المدينة، القطاع والتجربة.
              </p>
            </>
          ) : (
            <p className="text-slate-600 font-medium">لم نجد بعد مصدراً موثوقاً لأجر هذه المهنة في المغرب، لذلك لا نعرض رقماً.</p>
          )}
        </section>

        <section aria-labelledby="schools">
          <h2 id="schools" className="text-2xl font-black text-slate-800 mb-6">مدارس توصلك لهذه المهنة</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {schools.map((s) => (
              <li key={s.id}>
                <Link href={`/ecoles/${s.id}`} className="group flex items-center justify-between gap-3 p-5 rounded-2xl border border-slate-100 bg-white hover:border-primary/30 transition-colors h-full">
                  <span className="min-w-0">
                    <span className="block font-black text-slate-900" dir="ltr">{s.fr}</span>
                    <span className="block text-sm text-slate-600 font-medium">{s.name}</span>
                    <span className="block text-xs text-slate-500 font-bold mt-1">{accessLabels[s.access]}</span>
                  </span>
                  <ArrowLeft size={18} className="text-slate-400 group-hover:text-primary shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
