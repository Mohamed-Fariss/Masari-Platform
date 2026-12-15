import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import PageShell from "@/components/PageShell";
import AdmissionSimulator from "@/components/AdmissionSimulator";

export const metadata: Metadata = {
  title: "محاكي القبول ونقطة الانتقاء | مساري",
  description: "احسب معدل البكالوريا ونقطة الانتقاء الأولي وقارنها بعتبات ENSA وENSAM وENCG وكليات الطب والهندسة المعمارية.",
};

export default function SimulateurPage() {
  return (
    <PageShell
      badge="محاكي القبول"
      icon={Calculator}
      title="احسب حظوظك في المدارس العليا"
      subtitle="أدخل نقطك لحساب معدل البكالوريا ونقطة الانتقاء الأولي، وقارنها مباشرة بعتبات المدارس التي تقبل شعبتك."
    >
      <AdmissionSimulator />
    </PageShell>
  );
}
