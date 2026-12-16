import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Briefcase } from "lucide-react";
import PageShell from "@/components/PageShell";
import CareerList from "@/components/CareerList";

export const metadata: Metadata = pageMeta({
  title: "دليل المهن | مساري",
  description: "ماذا يفعل المهندس، الطبيب، الصحفي أو الضابط؟ المهام، الصفات المطلوبة، المسار الدراسي والمدارس المغربية لكل مهنة.",
  path: "/metiers",
});

export default function MetiersPage() {
  return (
    <PageShell badge="دليل المهن" icon={Briefcase} title="اكتشف المهن" subtitle="المهام، الصفات المطلوبة، المسار الدراسي والمدارس التي توصلك لكل مهنة.">
      <CareerList />
    </PageShell>
  );
}
