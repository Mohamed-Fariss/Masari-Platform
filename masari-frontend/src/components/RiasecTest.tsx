"use client";

import { useState } from "react";
import { Brain, ArrowRight, RefreshCcw, Briefcase, CheckCircle2, Star, Target, GraduationCap } from "lucide-react";

const riasecQuestions = [
  // Realistic (R) - 6 items
  { text: "هل تحب استخدام الأدوات اليدوية أو الآلات لإصلاح الأشياء؟", type: "R" },
  { text: "هل تستمتع بالعمل في الهواء الطلق بدلاً من المكتبي؟", type: "R" },
  { text: "هل تهتم بالبناء أو النجارة أو ميكانيكا السيارات؟", type: "R" },
  { text: "هل تفضل حل المشكلات من خلال العمل الملموس بدلاً من النظريات؟", type: "R" },
  { text: "هل تحب زراعة النباتات أو العناية بالحيوانات؟", type: "R" },
  { text: "هل تجد متعة في تركيب الأجهزة الإلكترونية أو الأثاث؟", type: "R" },
  
  // Investigative (I) - 6 items
  { text: "هل تحب تحليل البيانات أو الأرقام لاكتشاف أنماط معينة؟", type: "I" },
  { text: "هل تستمتع بإجراء التجارب العلمية في المختبر؟", type: "I" },
  { text: "هل تحب قراءة الكتب العلمية أو التكنولوجية؟", type: "I" },
  { text: "هل تقضي وقتاً في التفكير في كيفية عمل الأشياء المعقدة؟", type: "I" },
  { text: "هل تحب حل الألغاز الرياضية أو البرمجية؟", type: "I" },
  { text: "هل تفضل البحث والدراسة حول موضوع معين بعمق؟", type: "I" },
  
  // Artistic (A) - 6 items
  { text: "هل تحب الرسم أو التصميم الجرافيكي أو الفنون البصرية؟", type: "A" },
  { text: "هل تستمتع بكتابة القصص أو الأشعار أو المدونات؟", type: "A" },
  { text: "هل تميل لابتكار طرق جديدة وغير تقليدية للقيام بالأشياء؟", type: "A" },
  { text: "هل تحب العزف على الآلات الموسيقية أو الغناء؟", type: "A" },
  { text: "هل تهتم بالتصميم الداخلي أو هندسة الديكور؟", type: "A" },
  { text: "هل تجد نفسك تعبر عن مشاعرك من خلال الفن؟", type: "A" },
  
  // Social (S) - 6 items
  { text: "هل تستمتع بمساعدة الآخرين في حل مشاكلهم الشخصية؟", type: "S" },
  { text: "هل تحب التدريس أو شرح المفاهيم للآخرين؟", type: "S" },
  { text: "هل تفضل العمل ضمن فريق بدلاً من العمل منفرداً؟", type: "S" },
  { text: "هل تهتم بالعمل التطوعي أو خدمة المجتمع؟", type: "S" },
  { text: "هل تتقن فن الاستماع والتعاطف مع الناس؟", type: "S" },
  { text: "هل تحب تنظيم الفعاليات الاجتماعية أو اللقاءات؟", type: "S" },
  
  // Enterprising (E) - 6 items
  { text: "هل تستمتع بقيادة مجموعة من الناس لتحقيق هدف مشترك؟", type: "E" },
  { text: "هل تحب إقناع الآخرين بفكرة أو منتج معين؟", type: "E" },
  { text: "هل تهتم ببدء مشروعك الخاص أو ريادة الأعمال؟", type: "E" },
  { text: "هل تجد متعة في اتخاذ القرارات المهمة والمسؤولة؟", type: "E" },
  { text: "هل تحب التفاوض وبيع الأفكار أو السلع؟", type: "E" },
  { text: "هل تطمح للوصول إلى مناصب إدارية أو قيادية؟", type: "E" },
  
  // Conventional (C) - 6 items
  { text: "هل تحب العمل في بيئة منظمة ذات قوانين واضحة؟", type: "C" },
  { text: "هل تستمتع بترتيب الملفات أو البيانات بشكل دقيق؟", type: "C" },
  { text: "هل تفضل المهام التي تتطلب الانتباه للتفاصيل الصغيرة؟", type: "C" },
  { text: "هل ترتاح للتعامل مع الميزانيات والحسابات المالية؟", type: "C" },
  { text: "هل تحب اتباع روتين يومي محدد في العمل؟", type: "C" },
  { text: "هل تفضل توثيق المعلومات وكتابة التقارير المنظمة؟", type: "C" },
];

const descriptions: Record<string, { name: string; desc: string; color: string; detailed: string }> = {
  R: { 
    name: "الواقعي (Realistic)", 
    desc: "تفضل العمل اليدوي والملموس.", 
    color: "bg-rose-500",
    detailed: "أنت شخص عملي تفضل التعامل مع الأشياء والآلات بدلاً من الأفكار المجردة. تبرع في المهن التي تتطلب مهارات يدوية وتقنية دقيقة."
  },
  I: { 
    name: "الاستقصائي (Investigative)", 
    desc: "تحب التحليل والتفكير بعمق.", 
    color: "bg-indigo-500",
    detailed: "تمتلك عقلية تحليلية قوية. تحب فهم أسرار الطبيعة والعلوم وحل المشكلات المعقدة من خلال البحث والتنقيب عن المعلومات."
  },
  A: { 
    name: "الفني (Artistic)", 
    desc: "تفكر بإبداع وتميل للخيال.", 
    color: "bg-amber-500",
    detailed: "أنت شخص مبدع، حساس، وغير تقليدي. تفضل البيئات التي تسمح لك بالتعبير عن نفسك بحرية وابتكار أفكار أو أعمال فنية فريدة."
  },
  S: { 
    name: "الاجتماعي (Social)", 
    desc: "تستمتع بالتواصل والمنفعة العامة.", 
    color: "bg-emerald-500",
    detailed: "أنت شخص عطوف تحب العمل مع الناس لمساعدتهم، تعليمهم، أو علاجهم. تبرع في بناء العلاقات وتقديم الدعم النفسي والاجتماعي."
  },
  E: { 
    name: "المغامر (Enterprising)", 
    desc: "تمتلك روح القيادة والمبادرة.", 
    color: "bg-violet-500",
    detailed: "تمتلك شخصية قيادية ومقنعة. تحب خوض المخاطر، إدارة المشاريع، والتأثير في الآخرين لتحقيق أهداف طموحة ونجاح مادي."
  },
  C: { 
    name: "التقليدي (Conventional)", 
    desc: "دقيق ومنظم جداً.", 
    color: "bg-sky-500",
    detailed: "أنت شخص منظم جداً، تحب العمل بالبيانات والأرقام واتباع القوانين الواضحة. تبرع في المهن التي تتطلب دقة متناهية وتنظيماً فائقاً."
  },
};

const deepAnalysisMap: Record<string, { title: string; explanation: string; paths: string[] }> = {
  IR: {
    title: "المبتكر التقني (The Technical Innovator)",
    explanation: "تجمع شخصيتك بين القدرة التحليلية والمهارة العملية. هذا المزيج مثالي للمجالات التي تتطلب حلاً للمشكلات التقنية المعقدة بناءً على أسس علمية صلبة.",
    paths: ["الهندسة (ENSA/ENSAM)", "الأقسام التحضيرية (CPGE - MPSI)", "الذكاء الاصطناعي وعلوم البيانات"]
  },
  IS: {
    title: "الباحث الإنساني (The Humanistic Researcher)",
    explanation: "لديك رغبة قوية في فهم العالم مع ميل لمساعدة الآخرين. هذا يجعلك بارعاً في المهن التي تتطلب ممارسة علمية تخدم رفاهية الإنسان.",
    paths: ["الطب والصيدلة (FMP/FMD)", "علم النفس الإكلينيكي", "البحث العلمي البيولوجي"]
  },
  EC: {
    title: "المدير الاستراتيجي (The Strategic Manager)",
    explanation: "أنت تمزج بين الروح القيادية والقدرة على التنظيم. هذا يجعلك قادراً على إدارة المؤسسات الكبرى وضمان سير العمل بدقة وكفاءة عالية.",
    paths: ["التسيير وإدارة المقاولات (ENCG)", "المعهد العالي للتجارة (ISCAE)", "المحاسبة والتدقيق"]
  },
  AS: {
    title: "المبدع الاجتماعي (The Social Creative)",
    explanation: "تستخدم إبداعك الفني لخدمة قضايا اجتماعية أو للتواصل مع الناس. أنت تبرع في المهن التي تنقل الأفكار والمشاعر بطريقة مبتكرة.",
    paths: ["التصميم الجرافيكي والتواصل", "الصحافة والإعلام", "السينما والفنون الجميلة"]
  },
  IE: {
    title: "رائد الأعمال العلمي (The Scientific Entrepreneur)",
    explanation: "تمتلك فضولاً علمياً مع طموح لتحويل الأفكار إلى مشاريع ناجحة. أنت الشخص المثالي لإطلاق شركات ناشئة تعتمد على التكنولوجيا الحيوية أو الرقمية.",
    paths: ["إدارة المشاريع التكنولوجية", "نظم المعلومات الإدارية", "هندسة البرمجيات"]
  },
  SC: {
    title: "الداعم المنظم (The Organized Supporter)",
    explanation: "تحب تقديم الدعم للآخرين ولكن ضمن إطار عمل واضح ومنظم. أنت تبرع في إدارة الموارد البشرية أو التنظيم الصحي.",
    paths: ["إدارة الموارد البشرية", "التمريض وتقنيات الصحة (ISPITS)", "التدريس الإداري"]
  }
};

export default function RiasecTest() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 });
  const [finished, setFinished] = useState(false);

  const answer = (val: number) => {
    const qType = riasecQuestions[current].type;
    setScores(prev => ({ ...prev, [qType]: prev[qType] + val }));
    
    if (current + 1 < riasecQuestions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  const resetTest = () => {
    setScores({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 });
    setCurrent(0);
    setFinished(false);
  };

  const sortedPairs = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const hollandCode = sortedPairs.slice(0, 3).map(x => x[0]).join("");
  const primaryTraits = sortedPairs.slice(0, 3);
  
  // Logic for deep analysis text
  const topTwo = sortedPairs[0][0] + sortedPairs[1][0];
  const revTopTwo = sortedPairs[1][0] + sortedPairs[0][0];
  const deepAnalysis = deepAnalysisMap[topTwo] || deepAnalysisMap[revTopTwo] || {
    title: "شخصية متعددة الجوانب",
    explanation: "تمتلك مزيجاً فريداً من الميول التي تسمح لك بالنجاح في مسارات هجينة. نوصيك باستكشاف التخصصات التي تدمج بين نقاط قوتك الأساسية.",
    paths: ["الجامعات الدولية (UIR/UM6P)", "المدارس العليا للتدبير", "التخصصات التقنية الحديثة"]
  };

  return (
    <section id="riasec" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-secondary/10 text-secondary font-extrabold text-sm mb-4 border border-secondary/20 uppercase tracking-widest">
            Netherlands Guidance System
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 flex justify-center items-center gap-3">
            اختبار الميول المهنية المعمق <Brain className="text-primary" size={40} />
          </h2>
          <p className="text-slate-600 font-medium text-lg max-w-2xl mx-auto">
            لقد تمت ترقية الاختبار ليشمل 36 معياراً دقيقاً لضمان توجيه أكاديمي مثالي يتوافق مع طموحاتك
          </p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/60 overflow-hidden border border-slate-100 relative">
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12"></div>
          
          {/* Progress Bar */}
          <div className="bg-slate-100 h-3 w-full">
            <div 
              className="bg-primary h-full transition-all duration-700 ease-out relative" 
              style={{ width: `${finished ? 100 : (current / riasecQuestions.length) * 100}%` }}
            >
              <div className="absolute right-0 top-0 h-full w-2 bg-white/20"></div>
            </div>
          </div>

          <div className="p-8 md:p-16">
            {!finished ? (
              <div className="animate-in fade-in duration-700 max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                   <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-500 font-bold text-sm">
                    {Math.round((current / riasecQuestions.length) * 100)}% مكتمل
                  </span>
                  <span className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-primary/10 text-primary font-bold text-lg border border-primary/10">
                    السؤال {current + 1} / {riasecQuestions.length}
                  </span>
                </div>
                
                <h3 className="text-3xl md:text-5xl font-extrabold text-center mb-16 text-slate-800 leading-[1.3] min-h-[120px] flex items-center justify-center">
                  {riasecQuestions[current].text}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
                  {[
                    { val: 1, label: "أحب ذلك جداً", icon: "😍", color: "hover:border-primary hover:bg-primary/5", active: "border-primary bg-primary/5" },
                    { val: 0.75, label: "أميل لذلك", icon: "🙂", color: "hover:border-primary/60 hover:bg-primary/5", active: "border-primary/60 bg-primary/5" },
                    { val: 0.3, label: "ليس كثيراً", icon: "😐", color: "hover:border-slate-400 hover:bg-slate-50", active: "border-slate-400 bg-slate-50" },
                    { val: 0, label: "لا أحبه إطلاقاً", icon: "😒", color: "hover:border-rose-400 hover:bg-rose-50", active: "border-rose-400 bg-rose-50" }
                  ].map((btn) => (
                    <button 
                      key={btn.val}
                      onClick={() => answer(btn.val)} 
                      className={`p-8 rounded-[2rem] border-2 border-slate-100 transition-all text-center group bg-white shadow-sm hover:shadow-md hover:-translate-y-1 ${btn.color}`}
                    >
                      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{btn.icon}</div>
                      <div className="font-extrabold text-slate-700 text-lg">{btn.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="animate-in zoom-in-95 duration-700">
                {/* Result Header */}
                <div className="text-center mb-12">
                   <div className="mb-4 inline-block p-4 bg-green-50 rounded-full border border-green-100">
                    <CheckCircle2 className="text-green-500" size={48} />
                   </div>
                  <h3 className="text-4xl font-extrabold mb-4 text-slate-900">تحليل الميول المهنية الشامل</h3>
                  <p className="text-slate-500 font-medium text-lg mb-8">بناءً على إجاباتك الـ 36، إليك تفصيل دقيق لشخصيتك المهنية</p>
                  
                  <div className="inline-flex items-center justify-center gap-4 px-10 py-5 bg-gradient-to-r from-primary to-blue-700 text-white rounded-[2rem] text-3xl font-black tracking-[0.2em] shadow-2xl shadow-primary/30">
                    <Star className="text-secondary fill-secondary" /> {hollandCode} <Star className="text-secondary fill-secondary" />
                  </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 mb-16">
                  {/* Detailed Scores */}
                  <div className="lg:col-span-2 space-y-6 bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100">
                    <h4 className="font-extrabold text-slate-800 text-xl mb-6 flex items-center gap-2">
                       <Target className="text-primary" /> توزيع الميول الستة:
                    </h4>
                    <div className="grid gap-6">
                      {Object.entries(scores).map(([type, score]) => {
                        const d = descriptions[type];
                        const percentage = Math.round((score / 6) * 100);
                        return (
                          <div key={type} className="space-y-2">
                            <div className="flex justify-between items-end px-1">
                              <div>
                                <span className="font-black text-slate-900">{d.name.split(" ")[0]}</span>
                                <span className="text-xs text-slate-500 font-bold mr-2">{type}</span>
                              </div>
                              <span className="font-black text-primary">{percentage}%</span>
                            </div>
                            <div className="h-4 bg-slate-200 rounded-full overflow-hidden border border-white shadow-inner">
                              <div 
                                className={`h-full ${d.color} transition-all duration-1000 ease-out rounded-full relative`}
                                style={{ width: `${percentage}%` }}
                              >
                                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Top 3 Traits Cards */}
                  <div className="space-y-4">
                    <h4 className="font-extrabold text-slate-800 text-xl mb-6">السمات المسيطرة:</h4>
                    {primaryTraits.map(([type], idx) => {
                      const d = descriptions[type];
                      return (
                        <div key={type} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:border-primary/30 transition-all">
                          <div className={`absolute top-0 right-0 w-2 h-full ${d.color}`}></div>
                          <div className="flex items-start gap-4">
                            <div className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl text-white font-black text-2xl ${d.color} shadow-lg shadow-slate-200`}>
                              #{idx + 1}
                            </div>
                            <div>
                              <div className="font-black text-slate-900 text-lg mb-1">{d.name}</div>
                              <p className="text-sm font-medium text-slate-500 leading-relaxed">{d.detailed}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Deep Analysis & Paths */}
                <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden mb-12">
                   {/* Background Glow */}
                  <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full -ml-32 -mt-32"></div>
                  
                  <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-slate-900 font-black text-xs mb-6 uppercase tracking-wider">
                        Deep Analysis Results
                      </div>
                      <h4 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
                        أنت تصنف كـ: <br />
                        <span className="text-secondary">{deepAnalysis.title}</span>
                      </h4>
                      <p className="text-slate-300 text-lg font-medium leading-relaxed mb-8">
                        {deepAnalysis.explanation}
                      </p>
                    </div>

                    <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem]">
                      <h5 className="font-bold text-xl mb-6 flex items-center gap-3">
                         <GraduationCap className="text-secondary" /> المسارات الجامعية المغربية الموصى بها:
                      </h5>
                      <div className="grid gap-4">
                        {deepAnalysis.paths.map((path, i) => (
                          <div key={i} className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl border border-white/10 group hover:bg-white/20 transition-all">
                            <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">
                              {i + 1}
                            </div>
                            <span className="font-bold text-lg">{path}</span>
                            <ArrowRight className="mr-auto text-white/30 group-hover:text-white transition-colors" size={20} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <button onClick={resetTest} className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl border-2 border-slate-200 text-slate-600 font-black text-lg hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm">
                    <RefreshCcw size={22} /> إعادة الاختبار لاستكشاف المزيد
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
