import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import RiasecTest from "@/components/RiasecTest";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "اختبار الميول المهنية RIASEC | مساري",
  description: "36 سؤالاً لاكتشاف ميولك المهنية حسب نموذج هولاند، مع المهن والمدارس المغربية التي تناسبك.",
};

export default function TestPage() {
  return (
    <>
      <Navigation />
      <main id="main" className="min-h-screen bg-white pt-20">
        <RiasecTest />
      </main>
      <Footer />
    </>
  );
}
