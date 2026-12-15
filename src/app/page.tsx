import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  Brain,
  Calculator,
  CalendarDays,
  ChartColumn,
  CheckCircle2,
  AlertCircle,
  XCircle,
  LayoutDashboard,
  School,
  ShieldCheck,
  Landmark,
  MapPinned,
  Briefcase,
  HandCoins,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Mentors from "@/components/Mentors";
import { getSchool, schools } from "@/data/schools";
import { eligibility, preselectionScore, type Eligibility } from "@/lib/bac";

// Worked example shown in the hero: a PC pupil with 15 at the national exam and 14 at the regional one.
const EXAMPLE = { stream: "PC" as const, national: 15, regional: 14 };
const exampleScore = preselectionScore({ cc: 0, ...EXAMPLE });
const exampleRows = ["ensa", "encg", "ena", "ensam"].flatMap((id) => {
  const school = getSchool(id);
  const threshold = school?.thresholds?.[EXAMPLE.stream];
  if (!school || threshold === undefined) return [];
  return [{ id, name: school.fr, threshold, status: eligibility(exampleScore, threshold) }];
});

const statusView: Record<Eligibility, { label: string; icon: LucideIcon; className: string }> = {
  eligible: { label: "مؤهل", icon: CheckCircle2, className: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  tight: { label: "بهامش ضيق", icon: AlertCircle, className: "text-lime-800 bg-lime-50 border-lime-200" },
  close: { label: "قريب", icon: AlertCircle, className: "text-amber-800 bg-amber-50 border-amber-200" },
  far: { label: "بعيد", icon: XCircle, className: "text-rose-700 bg-rose-50 border-rose-200" },
};

const steps = [
  { n: 1, title: "اكتشف ميولك", desc: "36 سؤالاً تكشف نوع الأنشطة والمهن التي تناسب شخصيتك.", href: "/test", cta: "اختبار الميول" },
  { n: 2, title: "احسب حظوظك", desc: "حلل نقطك حسب المواد، واحسب نقطة الانتقاء وقارنها بعتبات المدارس.", href: "/simulateur", cta: "محاكي القبول" },
  { n: 3, title: "اختر واستعد", desc: "قارن المدارس، احفظ اختياراتك وتابع مواعيد الترشيح خطوة بخطوة.", href: "/ecoles", cta: "دليل المدارس" },
];

const tools: { href: string; icon: LucideIcon; title: string; desc: string; tone: string }[] = [
  { href: "/test", icon: Brain, title: "اختبار الميول", desc: "نموذج RIASEC مع المهن والمدارس المغربية التي تناسبك", tone: "bg-blue-100 text-primary" },
  { href: "/analyse", icon: ChartColumn, title: "تحليل النقط", desc: "نقاط قوتك حسب مواد شعبتك والمسارات المناسبة لها", tone: "bg-sky-100 text-sky-800" },
  { href: "/simulateur", icon: Calculator, title: "محاكي القبول", desc: "معدل البكالوريا ونقطة الانتقاء مقارنة بعتبات ENSA، ENCG، الطب...", tone: "bg-orange-100 text-orange-800" },
  { href: "/ecoles", icon: School, title: "دليل المدارس", desc: `شروط الولوج، المباريات، المدة والمهن لـ ${schools.length} مؤسسة`, tone: "bg-amber-100 text-amber-800" },
  { href: "/metiers", icon: Briefcase, title: "دليل المهن", desc: "المهام، الصفات المطلوبة والمسار الدراسي لكل مهنة", tone: "bg-rose-100 text-rose-800" },
  { href: "/aides", icon: HandCoins, title: "المنحة والسكن", desc: "مبلغ المنحة الجامعية، شروطها ومواعيدها، والأحياء الجامعية", tone: "bg-teal-100 text-teal-800" },
  { href: "/calendrier", icon: CalendarDays, title: "تقويم المباريات", desc: "المحطات الأساسية وخطة عمل تتابع بها تقدمك", tone: "bg-emerald-100 text-emerald-800" },
  { href: "/masari", icon: LayoutDashboard, title: "مساري ديالي", desc: "كل نتائجك في تقرير واحد تطبعه وتناقشه مع أسرتك", tone: "bg-violet-100 text-violet-800" },
];

const values = [
  { icon: MapPinned, title: "مبني على النظام المغربي", desc: "شعب البكالوريا، نقطة الانتقاء (75% وطني + 25% جهوي)، المباريات ومواعيد cursussup." },
  { icon: Landmark, title: "روابط للمصادر الرسمية", desc: "لكل عتبة مصدرها وسنتها، ومعها روابط البوابات الرسمية للتأكد قبل الترشيح." },
  { icon: ShieldCheck, title: "معلوماتك ملكك", desc: "بدون حساب تبقى على جهازك. مع حساب Google تسترجعها من أي جهاز وتحذفها متى شئت." },
];

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main" className="min-h-screen bg-slate-50 selection:bg-secondary/30 selection:text-primary pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden pt-12 pb-16 md:pt-24 md:pb-28">
          <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" aria-hidden="true"></div>
          <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[30rem] h-[30rem] rounded-full bg-secondary/10 blur-3xl" aria-hidden="true"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 border border-primary/20">
                  <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true"></span>
                  التوجيه بعد البكالوريا، في مكان واحد
                </p>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.25] mb-6">
                  ارسم مستقبلك{" "}
                  <span className="text-primary relative whitespace-nowrap">
                    بثقة
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 5 Q 50 15 100 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                  </span>{" "}
                  ووضوح
                </h1>

                <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed font-medium">
                  اكتشف ميولك، احسب نقطة الانتقاء، وقارن أكثر من 20 مدرسة وكلية مغربية. بدون تسجيل، وبالمجان.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/test" className="bg-primary text-white px-7 h-14 rounded-xl text-lg font-bold whitespace-nowrap hover:bg-blue-900 transition-colors shadow-xl shadow-primary/20 flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30">
                    ابدأ اختبار الميول <ArrowLeft size={20} aria-hidden="true" />
                  </Link>
                  <Link href="/simulateur" className="bg-white text-slate-800 px-7 h-14 rounded-xl text-lg font-bold whitespace-nowrap border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30">
                    <Calculator size={20} className="text-secondary" aria-hidden="true" /> احسب حظوظك
                  </Link>
                </div>
              </div>

              {/* Example result: shows what the simulator gives, with real formulas and thresholds */}
              <figure className="bg-white border border-slate-100 p-6 md:p-8 rounded-[2rem] shadow-2xl shadow-slate-200/60">
                <figcaption className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-bold text-slate-900 text-lg">محاكي القبول</span>
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">مثال توضيحي</span>
                </figcaption>

                <div className="grid grid-cols-3 gap-3 mb-6 text-center">
                  <div className="bg-slate-50 rounded-2xl p-3">
                    <div className="text-xs font-bold text-slate-600 mb-1">الشعبة</div>
                    <div className="font-black text-slate-900">علوم فيزيائية</div>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-3">
                    <div className="text-xs font-bold text-slate-600 mb-1">الوطني / الجهوي</div>
                    <div className="font-black text-slate-900 tabular-nums" dir="ltr">{EXAMPLE.national} / {EXAMPLE.regional}</div>
                  </div>
                  <div className="bg-primary rounded-2xl p-3 text-white">
                    <div className="text-xs font-bold text-blue-100 mb-1">نقطة الانتقاء</div>
                    <div className="font-black text-xl tabular-nums">{exampleScore.toFixed(2)}</div>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {exampleRows.map((r) => {
                    const v = statusView[r.status];
                    return (
                      <li key={r.id} className="flex items-center justify-between gap-3 border border-slate-100 rounded-xl px-4 py-3">
                        <span className="font-black text-slate-900" dir="ltr">{r.name}</span>
                        <span className="flex items-center gap-3">
                          <span className="text-sm text-slate-600 tabular-nums">العتبة {r.threshold.toFixed(2)}</span>
                          <span className={`inline-flex items-center gap-1.5 text-sm font-bold border rounded-full px-3 py-1 ${v.className}`}>
                            <v.icon size={16} aria-hidden="true" /> {v.label}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="text-xs text-slate-500 mt-4">عتبات استرشادية من آخر دورة منشورة، ومصدر كل عتبة في صفحة المدرسة.</p>
              </figure>
            </div>
          </div>
        </section>

        {/* Three steps */}
        <section aria-labelledby="steps-title" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="steps-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 text-center">3 خطوات لاختيار مسارك</h2>
            <p className="text-slate-600 font-medium text-center mb-10 md:mb-12">ابدأ من حيث شئت، وكل نتيجة تُحفظ في «مساري ديالي».</p>
            <ol className="grid md:grid-cols-3 gap-6">
              {steps.map((s) => (
                <li key={s.n} className="relative bg-slate-50 rounded-[2rem] p-6 md:p-8 border border-slate-100">
                  <span className="w-12 h-12 rounded-2xl bg-primary text-white font-black text-xl flex items-center justify-center mb-5" aria-hidden="true">{s.n}</span>
                  <h3 className="font-black text-xl text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-slate-600 font-medium leading-relaxed mb-5">{s.desc}</p>
                  <Link href={s.href} className="inline-flex items-center gap-2 text-primary font-bold hover:underline min-h-11">
                    {s.cta} <ArrowLeft size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Tools */}
        <section aria-labelledby="tools-title" className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="tools-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-10 text-center">أدوات مساري</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {tools.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="group flex gap-4 bg-white p-6 rounded-[1.75rem] border border-slate-100 shadow-lg shadow-slate-200/40 hover:border-primary/30 hover:shadow-xl transition-[border-color,box-shadow] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                >
                  <span className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${t.tone}`}>
                    <t.icon size={24} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-black text-lg text-slate-900 mb-1 group-hover:text-primary transition-colors">{t.title}</span>
                    <span className="block text-slate-600 text-sm font-medium leading-relaxed">{t.desc}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Masari */}
        <section aria-labelledby="values-title" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="values-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-10 text-center">لماذا مساري؟</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map((v) => (
                <div key={v.title} className="p-6 md:p-8 rounded-[2rem] border border-slate-100 bg-slate-50">
                  <v.icon size={28} className="text-primary mb-4" aria-hidden="true" />
                  <h3 className="font-black text-xl text-slate-900 mb-2">{v.title}</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Mentors />
      </main>
      <Footer />
    </>
  );
}
