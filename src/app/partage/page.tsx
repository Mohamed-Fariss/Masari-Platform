import type { Metadata } from "next";
import { Share2 } from "lucide-react";
import PageShell from "@/components/PageShell";
import SharedReport from "@/components/SharedReport";

export const metadata: Metadata = {
  title: "تقرير مساري مشارك | مساري",
  description: "تقرير توجيه شاركه تلميذ(ة) من منصة مساري: الميول، النقط والمدارس المختارة.",
  robots: { index: false, follow: false },
};

export default function PartagePage() {
  return (
    <PageShell badge="تقرير مشارك" icon={Share2} title="تقرير مساري" subtitle="الميول، النقط والمدارس التي اختارها التلميذ(ة)، للاطلاع والنقاش مع الأسرة أو مستشار التوجيه.">
      <SharedReport />
    </PageShell>
  );
}
