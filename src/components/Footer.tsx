import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import FeedbackButton from "./FeedbackButton";

const quickLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/simulateur", label: "محاكي القبول" },
  { href: "/ecoles", label: "دليل المدارس" },
  { href: "/test", label: "اختبار الميول RIASEC" },
  { href: "/analyse", label: "تحليل النقط" },
  { href: "/comparer", label: "مقارنة المدارس" },
  { href: "/metiers", label: "دليل المهن" },
  { href: "/aides", label: "المنحة والسكن" },
  { href: "/calendrier", label: "تقويم المباريات" },
  { href: "/masari", label: "مساري ديالي" },
];

const officialLinks = [
  { url: "https://www.cursussup.gov.ma", label: "cursussup.gov.ma", desc: "بوابة الترشيح بعد البكالوريا" },
  { url: "https://www.cpge.ac.ma", label: "cpge.ac.ma", desc: "الأقسام التحضيرية" },
  { url: "https://www.minhaty.ma", label: "minhaty.ma", desc: "المنحة الجامعية" },
  { url: "https://www.men.gov.ma", label: "men.gov.ma", desc: "وزارة التربية الوطنية" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-20 pb-10 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary flex items-center justify-center text-white font-bold text-xl rounded-xl shadow-lg" aria-hidden="true">
                م
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight pt-1">مساري</span>
            </div>
            <p className="text-slate-400 font-medium leading-relaxed max-w-md mb-6">
              منصة مغربية تفاعلية لتوجيه التلاميذ والطلبة نحو مساراتهم الأكاديمية والمهنية، بالجمع بين الميول، النقط وشروط ولوج المؤسسات.
            </p>
            <p className="flex items-start gap-2 text-slate-400 text-sm max-w-md">
              <ShieldCheck size={18} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
              بياناتك لا تُشارك مع أي طرف. بدون حساب تبقى على جهازك فقط، ومع حساب Google تُحفظ في حسابك ويمكنك حذفها في أي وقت.{" "}
              <Link href="/confidentialite" className="text-white/90 underline underline-offset-2 hover:text-white">سياسة الخصوصية</Link>
            </p>
          </div>

          <nav aria-label="روابط سريعة">
            <h2 className="text-white font-bold text-lg mb-6">روابط سريعة</h2>
            <ul className="space-y-3 text-slate-400 font-medium">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors flex gap-2 items-center">
                    <span className="text-secondary" aria-hidden="true">•</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="مصادر رسمية">
            <h2 className="text-white font-bold text-lg mb-6">مصادر رسمية</h2>
            <ul className="space-y-4 text-slate-400 font-medium">
              {officialLinks.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="group block hover:text-white transition-colors">
                    <span className="flex items-center gap-2 text-white/90" dir="ltr">
                      <ExternalLink size={14} aria-hidden="true" /> {l.label}
                    </span>
                    <span className="text-sm">{l.desc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 font-medium text-sm">© {new Date().getFullYear()} منصة مساري. جميع الحقوق محفوظة.</p>
          <FeedbackButton className="text-white/90 font-bold text-sm hover:text-white min-h-11" />
          <p className="text-slate-500 font-medium text-sm">المعلومات استرشادية — تأكد دائماً من المصادر الرسمية.</p>
        </div>
      </div>
    </footer>
  );
}
