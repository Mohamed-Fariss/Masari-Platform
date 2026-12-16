import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calculator, Clock, GraduationCap, MapPin, ListChecks, Briefcase, ExternalLink, School as SchoolIcon, Users } from "lucide-react";
import PageShell, { Disclaimer } from "@/components/PageShell";
import FavoriteButton from "@/components/FavoriteButton";
import { CompareBar, CompareButton } from "@/components/Compare";
import ThresholdSource from "@/components/ThresholdSource";
import { schools, getSchool, domains, accessLabels, DATA_DISCLAIMER } from "@/data/schools";
import { getStream } from "@/data/streams";
import { riasecProfiles } from "@/data/riasec";

export const dynamicParams = false;

export function generateStaticParams() {
  return schools.map((s) => ({ id: s.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const school = getSchool(id);
  if (!school) return {};
  return pageMeta({ title: `${school.fr} — ${school.name} | مساري`, description: school.summary, path: `/ecoles/${school.id}` });
}

function InfoCard({ icon: Icon, label, children }: { icon: typeof Clock; label: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100">
      <div className="flex items-center gap-2 text-slate-500 font-bold text-sm mb-2">
        <Icon size={18} className="text-secondary" aria-hidden="true" /> {label}
      </div>
      <div className="font-black text-slate-900">{children}</div>
    </div>
  );
}

export default async function SchoolPage({ params }: Props) {
  const { id } = await params;
  const school = getSchool(id);
  if (!school) notFound();

  const domain = domains.find((d) => d.id === school.domain)?.label;

  return (
    <PageShell badge={domain ?? "مؤسسة"} icon={SchoolIcon} title={school.fr} subtitle={school.name}>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/ecoles" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
            <ArrowRight size={18} aria-hidden="true" /> العودة إلى دليل المدارس
          </Link>
          <div className="flex flex-wrap gap-3">
            <FavoriteButton id={school.id} name={school.fr} />
            <CompareButton id={school.id} name={school.fr} />
            <Link href="/simulateur" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-900 transition-colors">
              <Calculator size={20} aria-hidden="true" /> احسب حظوظك
            </Link>
          </div>
        </div>

        <section className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-xl shadow-slate-200/40">
          <p className="text-lg text-slate-700 leading-relaxed font-medium mb-8">{school.summary}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <InfoCard icon={ListChecks} label="طريقة الولوج">{accessLabels[school.access]}</InfoCard>
            <InfoCard icon={Clock} label="مدة التكوين">{school.duration}</InfoCard>
            <InfoCard icon={GraduationCap} label="الشهادة">{school.diploma}</InfoCard>
            <InfoCard icon={Users} label="عدد المقاعد">{school.places ? school.places.toLocaleString("fr-MA") : "غير منشور"}</InfoCard>
          </div>
        </section>

        <div className="grid lg:grid-cols-2 gap-8">
          <section aria-labelledby="thresholds" className="bg-white rounded-[2.5rem] p-8 border border-slate-100">
            <h2 id="thresholds" className="text-2xl font-black text-slate-800 mb-6">الشعب المقبولة والعتبات</h2>
            <table className="w-full text-right">
              <caption className="sr-only">عتبات الانتقاء الأولي حسب الشعبة</caption>
              <thead>
                <tr className="text-slate-500 text-sm border-b border-slate-100">
                  <th scope="col" className="py-3 font-bold">الشعبة</th>
                  <th scope="col" className="py-3 font-bold">العتبة الاسترشادية{school.thresholdSource ? ` ${school.thresholdSource.year}` : ""}</th>
                </tr>
              </thead>
              <tbody>
                {school.streams.map((code) => {
                  const t = school.thresholds?.[code];
                  return (
                    <tr key={code} className="border-b border-slate-50">
                      <td className="py-3 font-bold text-slate-800">{getStream(code).short}</td>
                      <td className="py-3 font-black tabular-nums text-slate-900">{t !== undefined ? `${t} / 20` : <span className="text-slate-500 font-medium">غير منشورة</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {school.formula && <p className="mt-6 text-slate-700 font-medium"><strong>صيغة نقطة الانتقاء:</strong> {school.formula}</p>}
            {school.thresholdNote && <p className="mt-3 text-slate-600 text-sm leading-relaxed">{school.thresholdNote}</p>}
            {school.thresholdSource && <div className="mt-4"><ThresholdSource source={school.thresholdSource} /></div>}
          </section>

          <section aria-labelledby="steps" className="bg-white rounded-[2.5rem] p-8 border border-slate-100">
            {school.conditions && (
              <div className="mb-8">
                <h2 className="text-2xl font-black text-slate-800 mb-4">شروط الترشيح</h2>
                <ul className="space-y-2 list-disc pr-5 text-slate-700 font-medium leading-relaxed">
                  {school.conditions.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            )}
            <h2 id="steps" className="text-2xl font-black text-slate-800 mb-6">مراحل الانتقاء</h2>
            <ol className="space-y-4">
              {school.selection.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="w-9 h-9 shrink-0 rounded-full bg-primary/10 text-primary font-black flex items-center justify-center">{i + 1}</span>
                  <span className="font-bold text-slate-700 pt-1.5">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <section aria-labelledby="careers" className="bg-slate-900 text-white rounded-[2.5rem] p-8 lg:col-span-2">
            <h2 id="careers" className="text-2xl font-black mb-6 flex items-center gap-3"><Briefcase className="text-secondary" aria-hidden="true" /> مهن بعد التخرج</h2>
            <ul className="flex flex-wrap gap-3 mb-8">
              {school.careers.map((c) => (
                <li key={c} className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 font-bold">{c}</li>
              ))}
            </ul>
            <h3 className="font-bold text-slate-300 mb-3">تناسب أكثر الميول:</h3>
            <ul className="flex flex-wrap gap-3">
              {school.riasec.map((l) => (
                <li key={l} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm font-bold">
                  <span className={`w-3 h-3 rounded-full ${riasecProfiles[l].color}`} aria-hidden="true"></span> {riasecProfiles[l].name}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="where" className="bg-white rounded-[2.5rem] p-8 border border-slate-100">
            <h2 id="where" className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3"><MapPin className="text-secondary" aria-hidden="true" /> المدن</h2>
            <ul className="flex flex-wrap gap-2 mb-8">
              {school.cities.map((c) => (
                <li key={c} className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100 font-bold text-slate-700 text-sm">{c}</li>
              ))}
            </ul>
            {school.link && (
              <a href={school.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                <ExternalLink size={18} aria-hidden="true" /> الموقع الرسمي: <span dir="ltr">{school.link.label}</span>
              </a>
            )}
          </section>
        </div>

        <Disclaimer>{DATA_DISCLAIMER}</Disclaimer>
      </div>
      <CompareBar />
    </PageShell>
  );
}
