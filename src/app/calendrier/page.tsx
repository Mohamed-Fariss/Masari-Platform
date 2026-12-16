import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { CalendarDays, ExternalLink } from "lucide-react";
import PageShell, { Disclaimer } from "@/components/PageShell";
import Checklist from "@/components/Checklist";
import AddToCalendar from "@/components/AddToCalendar";
import { calendarEvents } from "@/data/calendar";
import { getSchool } from "@/data/schools";

export const metadata: Metadata = pageMeta({
  title: "تقويم المباريات والترشيحات بعد البكالوريا | مساري",
  description: "المراحل الأساسية للترشيح للمدارس العليا بالمغرب: CPGE، Cursussup، ENSA، الطب، ENA، FST، المنحة، مع خطة عمل شخصية.",
  path: "/calendrier",
});

export default function CalendrierPage() {
  return (
    <PageShell
      badge="التقويم"
      icon={CalendarDays}
      title="تقويم الترشيحات والمباريات"
      subtitle="المحطات الأساسية من الاستكشاف إلى التسجيل النهائي، مع خطة عمل تتابع بها تقدمك خطوة بخطوة."
    >
      <div className="space-y-8">
        <Disclaimer>
          الأشهر مبنية على حملة 2025 وهي تقريبية. التواريخ الدقيقة يعلن عنها كل سنة على البوابات الرسمية (cursussup.gov.ma، cpge.ac.ma...) — تأكد منها قبل أي أجل.
        </Disclaimer>

        <section aria-labelledby="ics" className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="ics" className="font-black text-xl text-slate-900 mb-1">لا تفوّت أي أجل</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              أضف تذكيرات المحطات إلى تقويم هاتفك (Google Calendar، iPhone، Outlook). كل تذكير يصلك قبل الافتتاح المعتاد للترشيح بأيام، لتتحقق من التاريخ الرسمي.
            </p>
          </div>
          <AddToCalendar events={calendarEvents} label="أضف كل التذكيرات إلى تقويمي" variant="large" />
        </section>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <section aria-labelledby="timeline" className="lg:col-span-3">
            <h2 id="timeline" className="sr-only">الجدول الزمني</h2>
            <ol className="relative border-r-4 border-primary/15 mr-3 space-y-6">
              {calendarEvents.map((e) => (
                <li key={e.id} className="relative pr-8">
                  <span className="absolute -right-[14px] top-6 w-6 h-6 rounded-full bg-white border-4 border-primary" aria-hidden="true"></span>
                  <article className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-lg shadow-slate-200/40">
                    <div className="inline-block px-3 py-1 rounded-lg bg-secondary/15 text-orange-800 font-black text-sm mb-3">{e.months}</div>
                    <h3 className="font-black text-xl text-slate-900 mb-2">{e.title}</h3>
                    <p className="text-slate-600 font-medium leading-relaxed">{e.detail}</p>
                    {(e.schoolIds || e.link || e.remind) && (
                      <div className="flex flex-wrap items-center gap-2 mt-4">
                        {e.schoolIds?.map((id) => {
                          const s = getSchool(id);
                          return s ? (
                            <Link key={id} href={`/ecoles/${id}`} className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-bold text-sm hover:bg-primary/15">
                              {s.fr}
                            </Link>
                          ) : null;
                        })}
                        {e.link && (
                          <a href={e.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 font-bold text-sm hover:border-primary/40">
                            <ExternalLink size={14} aria-hidden="true" /> <span dir="ltr">{e.link.label}</span>
                          </a>
                        )}
                        {e.remind && <AddToCalendar events={[e]} label="أضف تذكيراً" />}
                      </div>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </section>

          <div className="lg:col-span-2 lg:sticky lg:top-24">
            <Checklist />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
