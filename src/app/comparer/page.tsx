import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Scale } from "lucide-react";
import PageShell, { Disclaimer } from "@/components/PageShell";
import SchoolComparison from "@/components/SchoolComparison";
import { DATA_DISCLAIMER } from "@/data/schools";

export const metadata: Metadata = pageMeta({
  title: "مقارنة المدارس | مساري",
  description: "قارن بين مدرستين أو ثلاث: العتبة لشعبتك، طريقة الانتقاء، المدة، الشهادة، المدن والمهن.",
  path: "/comparer",
});

export default function ComparerPage() {
  return (
    <PageShell badge="مقارنة" icon={Scale} title="قارن بين المدارس" subtitle="العتبة لشعبتك، طريقة الانتقاء، المدة، الشهادة والمدن، جنباً إلى جنب.">
      <div className="space-y-8">
        <SchoolComparison />
        <Disclaimer>{DATA_DISCLAIMER}</Disclaimer>
      </div>
    </PageShell>
  );
}
