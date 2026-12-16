import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { School } from "lucide-react";
import PageShell, { Disclaimer } from "@/components/PageShell";
import SchoolCatalogue from "@/components/SchoolCatalogue";
import { DATA_DISCLAIMER } from "@/data/schools";

export const metadata: Metadata = pageMeta({
  title: "دليل المدارس والمؤسسات بعد البكالوريا | مساري",
  description: "شروط الولوج، العتبات، المباريات، مدة التكوين والمهن لأهم المدارس والكليات المغربية بعد البكالوريا.",
  path: "/ecoles",
});

export default function EcolesPage() {
  return (
    <PageShell
      badge="دليل المدارس"
      icon={School}
      title="دليل المؤسسات بعد البكالوريا"
      subtitle="ابحث وقارن بين المدارس والكليات المغربية: الشعب المقبولة، العتبات، طريقة الانتقاء، المدة والمهن."
    >
      <div className="space-y-8">
        <Disclaimer>{DATA_DISCLAIMER}</Disclaimer>
        <SchoolCatalogue />
      </div>
    </PageShell>
  );
}
