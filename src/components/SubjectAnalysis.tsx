"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ChartPie, CheckCircle, AlertTriangle, Lightbulb, TrendingUp, Trophy, Compass, ArrowLeft } from "lucide-react";
import { getStream, streamFromTrack, type StreamCode } from "@/data/streams";
import { openProfile, useProfile } from "@/lib/storage";

type Subject = {
  id: string;
  name: string;
  score: number;
};

// University tracks (level 4). Secondary-school streams come from src/data/streams.ts.
const universitySubjects: Record<string, string[]> = {
  "الهندسة": ["التحليل الرياضي", "الجبر", "الميكانيك", "الكهرباء", "الكيمياء", "البرمجة (C)", "التواصل"],
  "الطب والصيدلة": ["التشريح", "البيوكيمياء", "البيولوجيا الخلوية", "الفيزياء الحيوية", "الأنسجة", "الإحصاء الحيوي", "المصطلحات"],
  "التجارة والتدبير": ["التدبير", "المحاسبة", "الاقتصاد", "الإحصاء", "القانون التجاري", "اللغات"],
  "العلوم والتقنيات": ["الرياضيات", "الفيزياء", "الكيمياء", "البيولوجيا", "الجيولوجيا", "المعلوماتية"],
  "القانون": ["مدخل للقانون", "القانون الدستوري", "العلوم السياسية", "الاقتصاد", "التدبير", "المصطلحات"],
  "الآداب": ["النحو والصرف", "الأدب", "تاريخ الأفكار", "المناهج", "اللغات", "الحضارة"],
  "العلوم الإنسانية": ["علم الاجتماع", "علم النفس", "الأنثروبولوجيا", "الديموغرافيا", "الفلسفة", "المناهج"],
  "الأقسام التحضيرية": ["التحليل", "الجبر", "الفيزياء", "الكيمياء", "علوم المهندس", "المعلوماتية (Python)", "الفرنسية/الفلسفة"],
  "Default": ["الرياضيات", "الفيزياء", "العلوم الحياتية", "الآداب", "اللغات", "الفلسفة"]
};

// Recommendation for secondary-school streams, based on the scores of the stream's own subjects.
function streamRecommendation(stream: StreamCode, score: (name: string) => number): string | null {
  const math = score("الرياضيات");
  const pc = score("الفيزياء والكيمياء");
  const svt = score("علوم الحياة والأرض");
  const si = score("علوم المهندس");
  switch (stream) {
    case "SM":
    case "PC":
      if (math >= 15 && pc >= 15) return "مستواك في الرياضيات والفيزياء يؤهلك للأقسام التحضيرية (MPSI / PCSI) ومدارس المهندسين (ENSA، ENSAM).";
      if (pc >= 14 && svt >= 14) return "توازنك بين الفيزياء وعلوم الحياة يفتح لك باب الطب والصيدلة وكليات العلوم والتقنيات (FST).";
      return null;
    case "SVT":
    case "SAGRO":
      if (svt >= 15 && pc >= 14) return "نقطك في علوم الحياة والفيزياء مناسبة لكليات الطب والصيدلة ومعهد الحسن الثاني للزراعة والبيطرة.";
      if (svt >= 13) return "فكّر في ISPITS (التمريض وتقنيات الصحة) وكليات العلوم والتقنيات (FST) في مسالك البيولوجيا.";
      return null;
    case "STE":
    case "STM":
      if (si >= 15 && math >= 14) return "قوتك في علوم المهندس تؤهلك لـ ENSAM، الأقسام التحضيرية TSI، أو المدارس العليا للتكنولوجيا (EST).";
      return "المدارس العليا للتكنولوجيا (EST) وشهادة التقني العالي (BTS) مسارات قوية ومطلوبة في سوق الشغل لشعبتك.";
    case "SE":
    case "SGC":
      if (math >= 14) return "نقطك في الرياضيات والاقتصاد مناسبة لـ ENCG والأقسام التحضيرية الاقتصادية (ECS / ECT) ثم ISCAE.";
      return "فكّر في ENCG، المدارس العليا للتكنولوجيا (تخصصات التدبير)، أو كليات العلوم القانونية والاقتصادية.";
    case "LET":
    case "SH":
    case "ASIL":
      return "مسارات مناسبة: كليات الآداب، القانون، الإعلام والاتصال (ISIC) والإجازة في التربية — حسب المواد التي تتفوق فيها.";
    case "ARTS":
      return "الهندسة المعمارية (ENA)، المعهد الوطني للفنون الجميلة وشهادات التقني العالي في التصميم تناسب شعبتك.";
    default:
      return null;
  }
}

export default function SubjectAnalysis() {
  const profile = useProfile();
  const userTrack = profile.track || "Default";
  const userLevel = profile.level ?? "";
  const stream = userLevel === "4" ? null : streamFromTrack(userTrack);
  const subjectNames = stream ? getStream(stream).subjects : universitySubjects[userTrack] || universitySubjects["Default"];

  const [scores, setScores] = useState<Record<string, number>>({});
  // Empty until the pupil types a grade: no made-up default.
  const subjects: Subject[] = subjectNames.map((name, i) => ({ id: `sub-${i}`, name, score: scores[name] ?? NaN }));
  const filled = subjects.filter((s) => !Number.isNaN(s.score));
  const canAnalyze = filled.length >= 3;

  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [report, setReport] = useState<{ strengths: string; weaknesses: string; recommendation: string; specialty?: string }>({
    strengths: "",
    weaknesses: "",
    recommendation: "",
    specialty: ""
  });

  const updateScore = (name: string, value: number) => {
    setScores({ ...scores, [name]: value });
  };

  const analyze = () => {
    if (!canAnalyze) return;
    const sorted = [...filled].sort((a, b) => b.score - a.score);
    const top2 = sorted.slice(0, 2);
    // Weak subjects: never one of the strengths, and only when really lower than them.
    const floor = Math.min(...top2.map((s) => s.score));
    const bottom2 = sorted.slice(2).filter((s) => s.score < floor).slice(-2);
    const score = (name: string) => filled.find((s) => s.name.startsWith(name))?.score ?? 0;

    let rec = "يُنصح بالتركيز على التخصصات العامة واستكشاف ميولك عبر اختبار الميول RIASEC.";
    let specialty = "";

    // Engineering students: subjects are looked up by name, not by position.
    if (userTrack === "الهندسة") {
      const mathScore = (score("التحليل الرياضي") + score("الجبر")) / 2;
      const mechScore = score("الميكانيك");
      const elecScore = score("الكهرباء");
      const infoScore = score("البرمجة");

      if (infoScore >= 16 && mathScore >= 16) {
        specialty = "Génie Informatique / IA / Big Data";
        rec = "أداؤك في المنطق والبرمجيات ممتاز. تخصصات الذكاء الاصطناعي وهندسة البرمجيات ستمكنك من الابتكار التقني.";
      } else if (elecScore >= 16 && mathScore >= 15) {
        specialty = "Génie Électrique / Mécatronique";
        rec = "تظهر قدرات هائلة في فهم الأنظمة الكهربائية والصناعية. هندسة الميكاترونيك والطاقة المتجددة هي خيارات استراتيجية لك.";
      } else if (mechScore >= 16 && mathScore >= 15) {
        specialty = "Génie Mécanique / Génie Civil / Génie Industriel";
        rec = "قوتك في الميكانيك والتخطيط تجعلك مرشحاً مثالياً للهندسة الميكانيكية أو المدنية أو إدارة سلاسل الإمداد (Logistique).";
      } else {
        specialty = "Génie Généraliste / Management";
        rec = "لديك توازن جيد، يمكنك التخصص في هندسة النظم أو الإدارة الهندسية.";
      }
    } else if (stream) {
      rec = streamRecommendation(stream, score) ?? rec;
    } else if (userTrack === "الطب والصيدلة") {
      if (score("التشريح") >= 17 || score("البيولوجيا الخلوية") >= 17) {
        rec = "تفوقك في البيولوجيا والتشريح يشير إلى مسار واعد في التخصصات الجراحية أو البحث الطبي.";
      }
    }

    setReport({
      strengths: top2.map(s => s.name).join(" و "),
      weaknesses: bottom2.map(s => s.name).join(" و "),
      recommendation: rec,
      specialty: specialty
    });
    setHasAnalyzed(true);
  };

  return (
    <section id="analysis" className="py-16 md:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm mb-6">
            <Compass size={18} aria-hidden="true" /> تحليل مخصص لشعبة: {stream ? getStream(stream).short : userTrack === "Default" ? "عامة" : userTrack}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">
            تحليل النقط حسب المواد
          </h1>
          <p className="text-slate-600 font-medium text-lg max-w-2xl mx-auto">
             اعرف نقاط قوتك والمسارات التي تناسبها حسب مناهج {userLevel === "4" ? "التعليم العالي" : "التعليم الثانوي"} بالمغرب
          </p>
          {profile.track === null && (
            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 bg-white border border-primary/15 rounded-2xl px-5 py-3">
              <p className="text-slate-700 font-medium text-sm">المواد أسفله عامة. حدد شعبتك لتظهر مواد شعبتك.</p>
              <button
                type="button"
                onClick={() => openProfile()}
                className="bg-primary text-white px-4 h-11 rounded-xl font-bold text-sm cursor-pointer hover:bg-blue-900 transition-colors"
              >
                حدد شعبتي
              </button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Input Form */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 p-10 border border-slate-100 transition-all hover:shadow-2xl">
            <h3 className="text-2xl font-black mb-10 flex items-center gap-3 text-slate-800">
              <Calculator className="text-primary" size={32} /> تقييم المواد الدراسية
            </h3>
            
            <p className="text-slate-600 text-sm mb-6">أدخل معدلك في كل مادة (من 20). يكفي 3 مواد على الأقل.</p>
            <div className="divide-y divide-slate-100">
              {subjects.map((sub) => {
                const step = (delta: number) => {
                  const base = Number.isNaN(sub.score) ? 10 : sub.score;
                  updateScore(sub.name, Math.min(20, Math.max(0, base + delta)));
                };
                return (
                  <div key={sub.id} className="flex items-center justify-between gap-3 py-3">
                    <label htmlFor={sub.id} className="font-bold text-slate-800">{sub.name}</label>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button type="button" onClick={() => step(-0.5)} aria-label={`إنقاص نقطة ${sub.name}`} className="w-11 h-11 rounded-xl border border-slate-200 text-slate-700 font-black text-xl hover:bg-slate-50 cursor-pointer">−</button>
                      <input
                        id={sub.id}
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={20}
                        step={0.25}
                        placeholder="—"
                        value={Number.isNaN(sub.score) ? "" : sub.score}
                        onChange={(e) => {
                          const v = parseFloat(e.target.value.replace(",", "."));
                          updateScore(sub.name, Number.isNaN(v) ? NaN : Math.min(20, Math.max(0, v)));
                        }}
                        className="w-20 h-11 bg-slate-50 border border-slate-200 rounded-xl text-center text-lg font-black text-primary tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      />
                      <button type="button" onClick={() => step(0.5)} aria-label={`زيادة نقطة ${sub.name}`} className="w-11 h-11 rounded-xl border border-slate-200 text-slate-700 font-black text-xl hover:bg-slate-50 cursor-pointer">+</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={analyze}
              disabled={!canAnalyze}
              className="w-full mt-10 bg-primary hover:bg-blue-900 text-white py-5 rounded-2xl font-black text-xl transition-colors shadow-[0_10px_30px_-5px_rgba(37,99,235,0.4)] flex justify-center items-center gap-3 group cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
            >
               توليد التقرير المخصص <TrendingUp aria-hidden="true" />
            </button>
            {!canAnalyze && <p className="text-center text-slate-600 text-sm mt-3">أدخل نقطة {filled.length === 2 ? "مادة أخرى" : `${3 - filled.length} مواد أخرى`} على الأقل.</p>}
          </div>

          {/* Analysis Results */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 p-10 border border-slate-100 h-fit sticky top-24">
            <h3 className="text-2xl font-black mb-10 flex items-center gap-3 text-slate-800">
              <ChartPie className="text-secondary" size={32} /> الخلاصة التوجيهية
            </h3>
            
            {!hasAnalyzed ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-slate-400 space-y-6 text-center">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center animate-pulse">
                  <ChartPie size={56} className="opacity-20" />
                </div>
                <p className="font-black text-xl text-slate-600 leading-relaxed">
                   أدخل درجاتك الحالية <br /> <span className="text-sm font-medium text-slate-400">سنقوم باقتراح تخصصات الهندسة والمسارات المثالية لك</span>
                </p>
              </div>
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="bg-emerald-50/50 border-r-8 border-emerald-500 p-6 rounded-2xl">
                  <h4 className="font-black text-emerald-900 mb-2 flex items-center gap-2">
                    <CheckCircle size={22} /> نقاط القوة البارزة
                  </h4>
                  <p className="text-emerald-800 font-bold text-lg">
                    {report.strengths} هي محركات نجاحك الأساسية في مسارك الدراسي.
                  </p>
                </div>

                {report.specialty && (
                  <div className="bg-amber-50/50 border-r-8 border-amber-500 p-6 rounded-2xl border border-amber-100">
                    <h4 className="font-black text-amber-900 mb-2 flex items-center gap-2">
                      <Trophy size={22} /> التخصص الهندسي المقترح
                    </h4>
                    <p className="text-amber-800 font-black text-2xl" dir="ltr">
                      {report.specialty}
                    </p>
                  </div>
                )}

                <div className="bg-gradient-to-br from-blue-600 to-indigo-800 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                  <h4 className="font-black text-white text-xl mb-4 flex items-center gap-2">
                    <Lightbulb size={24} className="text-secondary fill-secondary" /> المسار الموصى به
                  </h4>
                  <p className="text-blue-50 font-bold text-lg leading-relaxed">
                    {report.recommendation}
                  </p>
                </div>

                {report.weaknesses && (
                  <div className="bg-rose-50/50 border-r-8 border-rose-500 p-6 rounded-2xl">
                    <h4 className="font-black text-rose-900 mb-2 flex items-center gap-2">
                      <AlertTriangle size={22} aria-hidden="true" /> تنبيه الأداء
                    </h4>
                    <p className="text-rose-800 font-bold text-lg">
                      احرص على رفع مستواك في {report.weaknesses} لضمان التميز في المباريات الوطنية.
                    </p>
                  </div>
                )}

                {userLevel !== "4" && (
                  <Link href="/simulateur" className="flex items-center justify-between gap-3 p-5 rounded-2xl border-2 border-primary/20 text-primary font-black hover:bg-primary/5 transition-colors">
                    احسب نقطة الانتقاء وقارنها بعتبات المدارس <ArrowLeft size={20} aria-hidden="true" />
                  </Link>
                )}
                <Link href="/test" className="flex items-center justify-between gap-3 p-5 rounded-2xl border-2 border-slate-200 text-slate-800 font-black hover:bg-slate-50 transition-colors">
                  اكتشف ميولك المهنية (اختبار RIASEC) <ArrowLeft size={20} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
