import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LayoutDashboard } from "lucide-react";
import PageShell from "@/components/PageShell";
import Dashboard from "@/components/Dashboard";
import { accountsEnabled } from "@/auth";

export const metadata: Metadata = {
  ...pageMeta({
    title: "مساري ديالي — تقريري الشخصي | مساري",
    description: "نتائج اختبار الميول، نقطة الانتقاء، المدارس المفضلة وخطة العمل في تقرير واحد قابل للطباعة.",
    path: "/masari",
  }),
  robots: { index: false }, // personal report, nothing for search engines
};

export default function MasariPage() {
  return (
    <PageShell
      badge="مساري ديالي"
      icon={LayoutDashboard}
      title="تقريري الشخصي"
      subtitle="كل نتائجك في مكان واحد: ميولك، نقطك، المدارس التي اخترتها وتقدم خطة عملك."
    >
      <Dashboard accountsEnabled={accountsEnabled} />
    </PageShell>
  );
}
