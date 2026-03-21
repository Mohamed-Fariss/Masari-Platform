"use client";

import { useState, useEffect } from "react";
import { Calculator, ChartPie, CheckCircle, AlertTriangle, Lightbulb, TrendingUp, Trophy, Compass } from "lucide-react";

type Subject = {
  id: string;
  name: string;
  score: number;
};

const trackSubjects: Record<string, string[]> = {
  "العلوم الرياضية": ["الرياضيات", "الفيزياء والكيمياء", "علوم المهندس / SVT", "الفلسفة", "اللغات والتواصل"],
  "العلوم التجريبية": ["علوم الحياة والأرض", "الفيزياء والكيمياء", "الرياضيات", "الفلسفة", "اللغات والتواصل"],
  "العلوم الاقتصادية": ["المحاسبة والرياضيات المالية", "الاقتصاد العام والإحصاء", "التدبير المحاسباتي والمالي", "الفلسفة", "اللغات"],
  "الآداب والعلوم الإنسانية": ["اللغة العربية", "الفلسفة", "التاريخ والجغرافيا", "اللغة الأجنبية الثانية", "اللغة الأجنبية الأولى"],
  // University Tracks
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

export default function SubjectAnalysis() {
  const [userName, setUserName] = useState("");
  const [userTrack, setUserTrack] = useState("");
  const [userLevel, setUserLevel] = useState("");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [report, setReport] = useState<{ strengths: string; weaknesses: string; recommendation: string; specialty?: string }>({
    strengths: "",
    weaknesses: "",
    recommendation: "",
    specialty: ""
  });

  useEffect(() => {
    const name = localStorage.getItem("masari_user_name") || "";
    const track = localStorage.getItem("masari_user_track") || "Default";
    const level = localStorage.getItem("masari_user_level") || "";
    
    setUserName(name);
    setUserTrack(track);
    setUserLevel(level);

    const initialSubjects = (trackSubjects[track] || trackSubjects["Default"]).map((name, i) => ({
      id: `sub-${i}`,
      name,
      score: 14 // default score
    }));
    setSubjects(initialSubjects);
  }, []);

  const updateScore = (id: string, value: number) => {
    setSubjects(subjects.map(sub => sub.id === id ? { ...sub, score: value } : sub));
  };

  const analyze = () => {
    const sorted = [...subjects].sort((a, b) => b.score - a.score);
    const top2 = sorted.slice(0, 2);
    const bottom2 = sorted.slice(-2);

    let rec = "يُنصح بالتركيز على التخصصات العامة واستكشاف الميول عبر اختبار RIASEC أدناه.";
    let specialty = "";

    // Specific logic for Engineering students
    if (userTrack === "الهندسة") {
      const mathScore = subjects[0]?.score || 0;
      const physScore = subjects[1]?.score || 0;
      const siScore = subjects[2]?.score || 0;
      const infoScore = subjects[3]?.score || 0;

      if (infoScore >= 16 && mathScore >= 16) {
        specialty = "Génie Informatique / IA / Big Data";
        rec = "أداؤك في المنطق والبرمجيات ممتاز. تخصصات الذكاء الاصطناعي وهندسة البرمجيات ستمكنك من الابتكار التقني.";
      } else if (physScore >= 16 && siScore >= 16) {
        specialty = "Génie Électrique / Mécatronique";
        rec = "تظهر قدرات هائلة في فهم الأنظمة الفيزيائية والصناعية. هندسة الميكاترونيك والطاقة المتجددة هي خيارات استراتيجية لك.";
      } else if (siScore >= 16 && mathScore >= 15) {
        specialty = "Génie Civil / Génie Industriel";
        rec = "قوتك في علوم المهندس والتخطيط تجعلك مرشحاً مثالياً للهندسة المدنية أو إدارة سلاسل الإمداد (Logistique).";
      } else {
        specialty = "Génie Généraliste / Management";
        rec = "لديك توازن جيد، يمكنك التخصص في هندسة النظم أو الإدارة الهندسية.";
      }
    } 
    // Logic for High School Sc. Maths
    else if (userTrack === "العلوم الرياضية") {
      if (subjects[0].score >= 15 && subjects[1].score >= 15) {
        rec = "مستواك في الرياضيات والفيزياء يؤهلك لولوج الأقسام التحضيرية (CPGE) بنجاح كبير.";
      }
    }
    // Medicine
    else if (userTrack === "الطب والصيدلة") {
      if (subjects[0].score >= 17) {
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

  if (subjects.length === 0) return null;

  return (
    <section id="analysis" className="py-20 bg-slate-50 border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm mb-6">
            <Compass size={18} /> تحليل مخصص لشعبة: {userTrack}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">
            تقرير الأداء الأكاديمي والمهني
          </h2>
          <p className="text-slate-600 font-medium text-lg max-w-2xl mx-auto">
             تحليل دقيق لفرصك بناءً على مناهج {userLevel === "4" ? "التعليم العالي" : "التعليم الثانوي"} بالمغرب
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Input Form */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 p-10 border border-slate-100 transition-all hover:shadow-2xl">
            <h3 className="text-2xl font-black mb-10 flex items-center gap-3 text-slate-800">
              <Calculator className="text-primary" size={32} /> تقييم المواد الدراسية
            </h3>
            
            <div className="space-y-8">
              {subjects.map(sub => (
                <div key={sub.id} className="group">
                  <div className="flex justify-between items-center mb-4">
                    <label className="font-bold text-slate-800 text-lg">{sub.name}</label>
                    <div className="bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">
                      <span className="text-primary font-black text-xl">{sub.score}</span>
                      <span className="text-slate-400 font-bold text-sm ml-1">/ 20</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="0.5"
                    value={sub.score}
                    onChange={(e) => updateScore(sub.id, parseFloat(e.target.value))}
                    className="w-full h-3 bg-slate-100 rounded-full appearance-none cursor-pointer accent-primary transition-all active:scale-[1.01]"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={analyze}
              className="w-full mt-12 bg-primary hover:bg-blue-900 text-white py-5 rounded-2xl font-black text-xl transition-all shadow-[0_10px_30px_-5px_rgba(37,99,235,0.4)] flex justify-center items-center gap-3 group"
            >
               توليد التقرير المخصص <TrendingUp className="group-hover:translate-x-[-4px] transition-transform" />
            </button>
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
                    <p className="text-amber-800 font-black text-2xl uppercase tracking-tighter">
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

                <div className="bg-rose-50/50 border-r-8 border-rose-500 p-6 rounded-2xl">
                  <h4 className="font-black text-rose-900 mb-2 flex items-center gap-2">
                    <AlertTriangle size={22} /> تنبيه الأداء
                  </h4>
                  <p className="text-rose-800 font-bold text-lg">
                    احرص على رفع مستواك في {report.weaknesses} لضمان التميز في المباريات الوطنية.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
