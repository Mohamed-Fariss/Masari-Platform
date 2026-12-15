import type { Metadata } from "next";
import { LayoutDashboard } from "lucide-react";
import PageShell from "@/components/PageShell";
import Dashboard from "@/components/Dashboard";
import { accountsEnabled } from "@/auth";

export const metadata: Metadata = {
  title: "مساري ديالي — تقريري الشخصي | مساري",
  description: "نتائج اختبار الميول، نقطة الانتقاء، المدارس المفضلة وخطة العمل في تقرير واحد قابل للطباعة.",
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
