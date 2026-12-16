import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import type { ReactNode } from "react";
import { BedDouble, CalendarClock, CheckCircle2, ExternalLink, GraduationCap, HandCoins, Wallet } from "lucide-react";
import PageShell, { Disclaimer } from "@/components/PageShell";

export const metadata: Metadata = pageMeta({
  title: "المنحة والسكن الجامعي | مساري",
  description: "مبلغ المنحة الجامعية (minhaty)، شروطها ومواعيدها، السكن في الأحياء الجامعية (ONOUSC) ومنح الأقسام التحضيرية.",
  path: "/aides",
});

type Link = { label: string; url: string };

function Sources({ links }: { links: Link[] }) {
  return (
    <p className="text-sm text-slate-600 mt-6 pt-4 border-t border-slate-100">
      المصادر:{" "}
      {links.map((l, i) => (
        <span key={l.url}>
          {i > 0 && "، "}
          <a href={l.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2 hover:text-primary" dir="ltr">
            {l.label}
          </a>
        </span>
      ))}
    </p>
  );
}

function Card({ id, icon: Icon, title, official, children }: { id: string; icon: typeof Wallet; title: string; official: Link; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-xl shadow-slate-200/40">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <h2 id={id} className="text-2xl md:text-3xl font-black text-slate-900 flex items-center gap-3">
          <Icon size={28} className="text-primary" aria-hidden="true" /> {title}
        </h2>
        <a href={official.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 h-11 rounded-xl bg-primary text-white font-bold hover:bg-blue-900 transition-colors">
          <ExternalLink size={16} aria-hidden="true" /> <span dir="ltr">{official.label}</span>
        </a>
      </div>
      {children}
    </section>
  );
}

function Checks({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 font-medium text-slate-700 leading-relaxed">
          <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /> <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AidesPage() {
  return (
    <PageShell badge="المنحة والسكن" icon={HandCoins} title="المنحة والسكن الجامعي" subtitle="ما تحتاج معرفته لتمويل دراستك والسكن قرب مؤسستك، مع الروابط الرسمية.">
      <div className="space-y-8">
        <Card id="bourse" icon={Wallet} title="المنحة الجامعية" official={{ label: "minhaty.ma", url: "https://www.minhaty.ma" }}>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-primary text-white rounded-2xl p-6">
              <div className="text-blue-100 font-bold text-sm mb-1">منحة كاملة</div>
              <div className="text-3xl font-black tabular-nums">6.334 درهم</div>
              <div className="text-blue-100 text-sm mt-1">في السنة، تُصرف على 3 دفعات</div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <div className="text-slate-600 font-bold text-sm mb-1">نصف منحة</div>
              <div className="text-3xl font-black text-slate-900 tabular-nums">3.167 درهم</div>
              <div className="text-slate-600 text-sm mt-1">في السنة (السلك الأول)</div>
            </div>
          </div>
          <h3 className="font-black text-lg text-slate-800 mb-4">الشروط الأساسية</h3>
          <Checks
            items={[
              "الجنسية المغربية.",
              "ألا يتجاوز سنك 26 سنة في تاريخ الدورة العادية للبكالوريا.",
              <>التسجيل في <strong>السجل الاجتماعي الموحد (RSU)</strong> قبل إيداع الطلب بـ 24 ساعة على الأقل: المنحة تُمنح حسب وضعية الأسرة.</>,
              "إيداع الطلب إلكترونياً على minhaty.ma، ثم تتبع النتيجة على نفس البوابة.",
            ]}
          />
          <p className="flex gap-2 items-start mt-6 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl px-5 py-4 text-sm font-medium leading-relaxed">
            <CalendarClock size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
            الطلبات تُفتح في الصيف بعد البكالوريا: من 14 يوليوز إلى 30 شتنبر في 2025، ومن 15 يوليوز إلى 18 أكتوبر في 2026 حسب المصادر. سجّل في RSU قبل البكالوريا حتى لا تتأخر.
          </p>
          <Sources
            links={[
              { label: "tawjih.pro", url: "https://tawjih.pro/fr/actualites/bourse-universitaire-2025-2026-conditions-inscription-portail-minhaty" },
              { label: "demarchesmaroc.com", url: "https://www.demarchesmaroc.com/minhaty-inscription/" },
              { label: "lematin.ma", url: "https://lematin.ma/enseignement/bac-2026-les-demandes-de-bourse-sur-minhaty-sont-ouvertes/356597" },
            ]}
          />
        </Card>

        <Card id="logement" icon={BedDouble} title="السكن في الأحياء الجامعية" official={{ label: "onousc.ma", url: "https://www.onousc.ma" }}>
          <p className="text-slate-700 font-medium leading-relaxed mb-6">
            يسير المكتب الوطني للأعمال الجامعية الاجتماعية والثقافية (ONOUSC) الأحياء والمطاعم الجامعية. الطلب إلكتروني، والعدد محدود: قدّم طلبك في الوقت.
          </p>
          <Checks
            items={[
              "الطلب إلكتروني في نهاية الصيف (من 27 غشت إلى 21 شتنبر في 2025).",
              "مفتوح لحاملي البكالوريا من السنوات الثلاث الأخيرة.",
              "ألا تكون قد استفدت من السكن الجامعي في نفس السلك.",
              "التصريح بعدد الأطفال الذين تتكفل بهم الأسرة، مع وثائق البطاقة الوطنية والبكالوريا.",
              <>لأي مشكل تقني: <span dir="ltr" className="font-bold">logement@onousc.ma</span> مع رقم الملف ونسخة من البطاقة الوطنية والبكالوريا.</>,
            ]}
          />
          <Sources links={[{ label: "9rayti.com", url: "https://www.9rayti.com/article/ouverture-des-inscriptions-au-logement-universitaire-2025-2026" }]} />
        </Card>

        <Card id="cpge" icon={GraduationCap} title="منح الأقسام التحضيرية" official={{ label: "cpge.ac.ma", url: "https://www.cpge.ac.ma" }}>
          <Checks
            items={[
              "منحة الاستحقاق: للتلاميذ المتفوقين في الأقسام التحضيرية (الشروط على cpge.ac.ma).",
              "منحة مؤسسة OCP ومنحة مؤسسة ابن رشد: للتلاميذ المغاربة المؤهلين لمنحة الاستحقاق، حسب دخل الأسرة، والطلب عبر cpge.ac.ma.",
              "السكن في الداخليات يختلف حسب الثانوية: اسأل الثانوية التي قُبلت فيها عن شروطه وتكلفته.",
            ]}
          />
          <Sources
            links={[
              { label: "tawjihnet.net", url: "https://www.tawjihnet.net/actualites/cpge-bourse-de-merite-bourse-fondation-ocp-2020-2021/" },
              { label: "etudiant.ma", url: "https://etudiant.ma/bourses/eleves-des-classes-prepas-bourse-de-la-fondation-ibn-rochd-2021-2022" },
            ]}
          />
        </Card>

        <Disclaimer>
          المبالغ والمواعيد مأخوذة من مواقع إخبارية ومواقع توجيه (2025 و2026)، وقد تتغير كل سنة. المرجع هو البوابات الرسمية: minhaty.ma، onousc.ma وcpge.ac.ma.
        </Disclaimer>
      </div>
    </PageShell>
  );
}
