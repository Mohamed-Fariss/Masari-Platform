import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import SubjectAnalysis from "@/components/SubjectAnalysis";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "تحليل النقط حسب المواد | مساري",
  description: "أدخل نقطك في مواد شعبتك لتعرف نقاط قوتك والمسارات التي تناسبها.",
};

export default function AnalysePage() {
  return (
    <>
      <Navigation />
      <main id="main" className="min-h-screen bg-slate-50 pt-20">
        <SubjectAnalysis />
      </main>
      <Footer />
    </>
  );
}
