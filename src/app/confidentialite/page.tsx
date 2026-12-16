import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = pageMeta({
  title: "سياسة الخصوصية | مساري",
  description: "ما هي البيانات التي يحفظها مساري، أين تُحفظ، ومن يطلع عليها، وكيف تحذفها.",
  path: "/confidentialite",
});

// Written from what the code actually stores: localStorage keys (lib/storage.ts),
// and, only with a Google account, the masari_users / masari_user_data tables (lib/db.ts).
const UPDATED = "16 دجنبر 2026";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="bg-white rounded-[2rem] p-8 border border-slate-100">
      <h2 id={id} className="text-2xl font-black text-slate-900 mb-4">{title}</h2>
      <div className="space-y-3 text-slate-700 font-medium leading-relaxed">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <PageShell badge="الخصوصية" icon={ShieldCheck} title="سياسة الخصوصية" subtitle={`ما يحفظه مساري عنك، وكيف تتحكم فيه. آخر تحديث: ${UPDATED}.`}>
      <div className="space-y-6 max-w-3xl mx-auto">
        <Section id="principe" title="المبدأ">
          <p>يمكنك استعمال كل أدوات مساري بدون حساب. نجمع أقل ما يمكن من البيانات، فقط ما تحتاجه الأدوات لتعمل، ولا نبيعها ولا نشاركها مع أي طرف لأغراض إشهارية.</p>
        </Section>

        <Section id="sans-compte" title="بدون حساب: كل شيء على جهازك">
          <p>ما تدخله (اسمك، مستواك وشعبتك، نتيجة اختبار الميول، نقط البكالوريا، المدارس المفضلة، المقارنة وقائمة المهام) يُحفظ في متصفحك فقط (localStorage)، ولا يُرسل إلى خوادمنا.</p>
          <p>لحذفه: زر «تسجيل الخروج» في القائمة، أو مسح بيانات الموقع من إعدادات متصفحك.</p>
        </Section>

        <Section id="avec-compte" title="مع حساب Google">
          <p>إذا اخترت الدخول بحساب Google، نحفظ في قاعدة بياناتنا:</p>
          <ul className="list-disc pr-6 space-y-1">
            <li>بريدك الإلكتروني، اسمك وصورتك كما يرسلها Google؛</li>
            <li>دورك (تلميذ أو موجه)، مستواك، شعبتك، وتجربتك إن كنت موجهاً؛</li>
            <li>نتيجة اختبار الميول، نقط البكالوريا، المدارس المفضلة وقائمة المهام، لتجدها على أي جهاز.</li>
          </ul>
          <p>لا نطلع على كلمة سر Google ولا على أي شيء آخر في حسابك. الهدف الوحيد هو حفظ نتائجك ومزامنتها.</p>
        </Section>

        <Section id="hebergement" title="أين تُحفظ البيانات؟">
          <p>الموقع مستضاف عند Vercel، وقاعدة البيانات عند Neon (PostgreSQL)، والدخول عبر Google. قد تكون خوادم هذه الخدمات خارج المغرب. لا نستعمل أدوات تتبع إشهارية.</p>
          <p>لنعرف أي الصفحات تفيد أكثر، نستعمل Vercel Web Analytics: يحسب عدد الزيارات لكل صفحة بدون cookies وبدون التعرف عليك، ولا يُرسل نتائجك أبداً.</p>
          <p>زر «ملاحظة / مشكل» يرسل فقط نوع الملاحظة، نصها، والصفحة التي كنت فيها، بدون اسمك أو بريدك.</p>
        </Section>

        <Section id="droits" title="حقوقك">
          <p>طبقاً للقانون رقم 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي، لك الحق في الاطلاع على بياناتك وتصحيحها وحذفها والتعرض على معالجتها.</p>
          <ul className="list-disc pr-6 space-y-1">
            <li>الاطلاع والتصحيح: من صفحة «مساري» وملفك الشخصي.</li>
            <li>الحذف: زر «حذف حسابي نهائياً» في صفحة «مساري» يحذف حسابك وكل بياناته من قاعدة البيانات فوراً.</li>
          </ul>
          <p>إذا كان سنك أقل من 18 سنة، يُستحسن أن يطلع أحد والديك على هذه الصفحة قبل إنشاء حساب.</p>
        </Section>

        <Section id="changements" title="تغيير هذه السياسة">
          <p>إذا غيرنا طريقة التعامل مع بياناتك، سنحدّث هذه الصفحة وتاريخها أعلاه.</p>
        </Section>
      </div>
    </PageShell>
  );
}
