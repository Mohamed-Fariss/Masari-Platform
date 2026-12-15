"use client";

import { useState } from "react";
import Link from "next/link";
import { Brain, ArrowRight, ArrowLeft, RefreshCcw, CheckCircle2, Star, Target, GraduationCap, Briefcase, LayoutDashboard, Undo2 } from "lucide-react";
import { riasecProfiles, getPairProfile, matchSchools, RIASEC_LETTERS } from "@/data/riasec";
import type { RiasecLetter } from "@/data/schools";
import { streamFromTrack } from "@/data/streams";
import { KEYS, removeKeys, useProfile, useStoredJSON, writeJSON, type SavedRiasec } from "@/lib/storage";

const riasecQuestions: { text: string; type: RiasecLetter }[] = [
  // Realistic (R)
  { text: "هل تحب استخدام الأدوات اليدوية أو الآلات لإصلاح الأشياء؟", type: "R" },
  { text: "هل تستمتع بالعمل في الهواء الطلق بدلاً من العمل المكتبي؟", type: "R" },
  { text: "هل تهتم بالبناء أو النجارة أو ميكانيكا السيارات؟", type: "R" },
  { text: "هل تفضل حل المشكلات من خلال العمل الملموس بدلاً من النظريات؟", type: "R" },
  { text: "هل تحب زراعة النباتات أو العناية بالحيوانات؟", type: "R" },
  { text: "هل تجد متعة في تركيب الأجهزة الإلكترونية أو الأثاث؟", type: "R" },
  // Investigative (I)
  { text: "هل تحب تحليل البيانات أو الأرقام لاكتشاف أنماط معينة؟", type: "I" },
  { text: "هل تستمتع بإجراء التجارب العلمية في المختبر؟", type: "I" },
  { text: "هل تحب قراءة الكتب العلمية أو التكنولوجية؟", type: "I" },
  { text: "هل تقضي وقتاً في التفكير في كيفية عمل الأشياء المعقدة؟", type: "I" },
  { text: "هل تحب حل الألغاز الرياضية أو البرمجية؟", type: "I" },
  { text: "هل تفضل البحث والدراسة حول موضوع معين بعمق؟", type: "I" },
  // Artistic (A)
  { text: "هل تحب الرسم أو التصميم الجرافيكي أو الفنون البصرية؟", type: "A" },
  { text: "هل تستمتع بكتابة القصص أو الأشعار أو المدونات؟", type: "A" },
  { text: "هل تميل لابتكار طرق جديدة وغير تقليدية للقيام بالأشياء؟", type: "A" },
  { text: "هل تحب العزف على الآلات الموسيقية أو الغناء؟", type: "A" },
  { text: "هل تهتم بالتصميم الداخلي أو هندسة الديكور؟", type: "A" },
  { text: "هل تجد نفسك تعبر عن مشاعرك من خلال الفن؟", type: "A" },
  // Social (S)
  { text: "هل تستمتع بمساعدة الآخرين في حل مشاكلهم الشخصية؟", type: "S" },
  { text: "هل تحب التدريس أو شرح المفاهيم للآخرين؟", type: "S" },
  { text: "هل تفضل العمل ضمن فريق بدلاً من العمل منفرداً؟", type: "S" },
  { text: "هل تهتم بالعمل التطوعي أو خدمة المجتمع؟", type: "S" },
  { text: "هل تتقن فن الاستماع والتعاطف مع الناس؟", type: "S" },
  { text: "هل تحب تنظيم الفعاليات الاجتماعية أو اللقاءات؟", type: "S" },
  // Enterprising (E)
  { text: "هل تستمتع بقيادة مجموعة من الناس لتحقيق هدف مشترك؟", type: "E" },
  { text: "هل تحب إقناع الآخرين بفكرة أو منتج معين؟", type: "E" },
  { text: "هل تهتم ببدء مشروعك الخاص أو ريادة الأعمال؟", type: "E" },
  { text: "هل تجد متعة في اتخاذ القرارات المهمة والمسؤولة؟", type: "E" },
  { text: "هل تحب التفاوض وبيع الأفكار أو السلع؟", type: "E" },
  { text: "هل تطمح للوصول إلى مناصب إدارية أو قيادية؟", type: "E" },
  // Conventional (C)
  { text: "هل تحب العمل في بيئة منظمة ذات قوانين واضحة؟", type: "C" },
  { text: "هل تستمتع بترتيب الملفات أو البيانات بشكل دقيق؟", type: "C" },
  { text: "هل تفضل المهام التي تتطلب الانتباه للتفاصيل الصغيرة؟", type: "C" },
  { text: "هل ترتاح للتعامل مع الميزانيات والحسابات المالية؟", type: "C" },
  { text: "هل تحب اتباع روتين يومي محدد في العمل؟", type: "C" },
  { text: "هل تفضل توثيق المعلومات وكتابة التقارير المنظمة؟", type: "C" },
];

const PER_TYPE = riasecQuestions.length / 6;
const STAGES = 6;
const PER_STAGE = riasecQuestions.length / STAGES;

// Shown in 6 stages of 6 questions; each stage holds one question of every type,
// so a stage never asks the same kind of thing six times in a row.
const ordered = Array.from({ length: STAGES }, (_, stage) =>
  Array.from({ length: 6 }, (_, type) => riasecQuestions[type * PER_TYPE + stage]),
).flat();

const stageNames = ["الأنشطة اليومية", "الدراسة والتعلم", "الهوايات", "العمل مع الآخرين", "المسؤولية والقرار", "طريقة العمل"];

const choices = [
  { val: 1, label: "أحب ذلك جداً", dots: 4, color: "hover:border-primary hover:bg-primary/5" },
  { val: 0.75, label: "أميل لذلك", dots: 3, color: "hover:border-primary/60 hover:bg-primary/5" },
  { val: 0.3, label: "ليس كثيراً", dots: 2, color: "hover:border-slate-400 hover:bg-slate-50" },
  { val: 0, label: "لا أحبه إطلاقاً", dots: 1, color: "hover:border-rose-400 hover:bg-rose-50" },
];

function computeResult(answers: number[]) {
  const scores = Object.fromEntries(RIASEC_LETTERS.map((l) => [l, 0])) as Record<RiasecLetter, number>;
  answers.forEach((v, i) => {
    scores[ordered[i].type] += v;
  });
  const percents = Object.fromEntries(RIASEC_LETTERS.map((l) => [l, Math.round((scores[l] / PER_TYPE) * 100)])) as Record<RiasecLetter, number>;
  // Stable order on ties: keep the canonical RIASEC order.
  const top = [...RIASEC_LETTERS].sort((a, b) => scores[b] - scores[a]).slice(0, 3);
  return { percents, top, code: top.join("") };
}

export default function RiasecTest() {
  // Answers so far live in localStorage, so the pupil can leave and finish the test later.
  const progress = useStoredJSON<number[]>(KEYS.riasecProgress);
  const answers = Array.isArray(progress) ? progress.slice(0, ordered.length) : [];
  const [showSaved, setShowSaved] = useState(false);
  const [continuedAt, setContinuedAt] = useState(-1);
  const saved = useStoredJSON<SavedRiasec>(KEYS.riasec);
  const profile = useProfile();
  const stream = streamFromTrack(profile.track);

  const current = answers.length;
  const stage = Math.min(STAGES - 1, Math.floor(current / PER_STAGE));
  const atStageBreak = current > 0 && current % PER_STAGE === 0 && continuedAt !== current;

  const answer = (val: number) => {
    const next = [...answers, val];
    if (next.length === ordered.length) {
      const r = computeResult(next);
      writeJSON(KEYS.riasec, { code: r.code, top: r.top, percents: r.percents, savedAt: new Date().toISOString() } satisfies SavedRiasec);
      removeKeys([KEYS.riasecProgress]);
      setShowSaved(true);
      return;
    }
    writeJSON(KEYS.riasecProgress, next);
  };

  const back = () => {
    setContinuedAt(-1);
    writeJSON(KEYS.riasecProgress, answers.slice(0, -1));
  };
  const resetTest = () => {
    removeKeys([KEYS.riasecProgress]);
    setContinuedAt(-1);
    setShowSaved(false);
  };

  const result = showSaved && saved ? { percents: saved.percents, top: saved.top, code: saved.code } : null;

  const pair = result ? getPairProfile(result.top[0], result.top[1]) : null;
  const matches = result ? matchSchools(result.top, 6) : [];
  const careers = result ? Array.from(new Set(result.top.flatMap((l) => riasecProfiles[l].careers.slice(0, 3)))) : [];

  return (
    <section id="riasec" className="py-16 md:py-24 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-secondary/10 text-orange-800 font-extrabold text-sm mb-4 border border-secondary/20">
            نموذج هولاند RIASEC
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 flex justify-center items-center gap-3">
            اختبار الميول المهنية المعمق <Brain className="text-primary" size={40} aria-hidden="true" />
          </h1>
          <p className="text-slate-600 font-medium text-lg max-w-2xl mx-auto">
            36 سؤالاً لاكتشاف ميولك، مع ربط مباشر بالمؤسسات والمهن المغربية التي تناسبك
          </p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/60 overflow-hidden border border-slate-100 relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12" aria-hidden="true"></div>

          <div className="bg-slate-100 h-3 w-full" role="progressbar" aria-valuenow={Math.round((Math.min(current, riasecQuestions.length) / riasecQuestions.length) * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="تقدم الاختبار">
            <div className="bg-primary h-full transition-[width] duration-700 ease-out" style={{ width: `${result ? 100 : (current / riasecQuestions.length) * 100}%` }}></div>
          </div>

          <div className="p-8 md:p-16">
            {!result ? (
              <div className="max-w-4xl mx-auto">
                {current === 0 && saved && (
                  <div className="mb-10 flex flex-wrap items-center justify-between gap-4 bg-primary/5 border border-primary/10 rounded-2xl p-4">
                    <p className="font-bold text-slate-700">
                      لديك نتيجة محفوظة: <span className="font-black text-primary tracking-widest" dir="ltr">{saved.code}</span>
                    </p>
                    <button type="button" onClick={() => setShowSaved(true)} className="px-4 py-2 rounded-xl bg-primary text-white font-bold cursor-pointer">
                      عرض النتيجة
                    </button>
                  </div>
                )}

                {/* Stages */}
                <ol className="grid grid-cols-6 gap-1.5 mb-3" aria-label="مراحل الاختبار">
                  {stageNames.map((n, i) => {
                    const done = current >= (i + 1) * PER_STAGE;
                    return (
                      <li key={n} aria-current={i === stage && !atStageBreak ? "step" : undefined}>
                        <span className={`block h-2 rounded-full ${done ? "bg-primary" : i === stage ? "bg-primary/40" : "bg-slate-200"}`}></span>
                        <span className="sr-only">{`المرحلة ${i + 1}: ${n}${done ? " (مكتملة)" : ""}`}</span>
                      </li>
                    );
                  })}
                </ol>

                {atStageBreak ? (
                  <div className="text-center py-8 md:py-12" role="status">
                    <CheckCircle2 className="text-emerald-600 mx-auto mb-5" size={56} aria-hidden="true" />
                    <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">انتهت المرحلة {current / PER_STAGE} من {STAGES}</h3>
                    <p className="text-slate-600 font-medium text-lg mb-8">أجوبتك محفوظة على هذا الجهاز. يمكنك المتابعة الآن أو العودة لاحقاً من حيث توقفت.</p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setContinuedAt(current)}
                        className="inline-flex items-center gap-2 bg-primary text-white px-7 h-14 rounded-xl text-lg font-bold hover:bg-blue-900 transition-colors cursor-pointer"
                      >
                        المرحلة التالية: {stageNames[stage]} <ArrowLeft size={20} aria-hidden="true" />
                      </button>
                      <button type="button" onClick={back} className="inline-flex items-center gap-2 px-5 h-14 rounded-xl text-slate-700 font-bold border border-slate-200 hover:bg-slate-50 cursor-pointer">
                        <Undo2 size={18} aria-hidden="true" /> السؤال السابق
                      </button>
                    </div>
                  </div>
                ) : (
                <>
                <div className="flex flex-wrap justify-between items-center mb-10 md:mb-12 gap-3">
                  <span className="font-bold text-slate-700">
                    المرحلة {stage + 1} / {STAGES} · <span className="text-slate-600">{stageNames[stage]}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary font-bold border border-primary/10" aria-live="polite">
                    السؤال {(current % PER_STAGE) + 1} / {PER_STAGE}
                  </span>
                </div>

                <h3 className="text-2xl md:text-4xl font-extrabold text-center mb-12 md:mb-16 text-slate-800 leading-[1.4] min-h-[110px] flex items-center justify-center">
                  {ordered[current].text}
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {choices.map((btn) => (
                    <button
                      key={btn.val}
                      type="button"
                      onClick={() => answer(btn.val)}
                      className={`p-6 md:p-8 rounded-[2rem] border-2 border-slate-100 transition-all text-center group bg-white shadow-sm hover:shadow-md hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${btn.color}`}
                    >
                      <div className="flex justify-center gap-1.5 mb-4" aria-hidden="true">
                        {[1, 2, 3, 4].map((d) => (
                          <span key={d} className={`w-3 h-3 rounded-full ${d <= btn.dots ? "bg-primary" : "bg-slate-200"}`}></span>
                        ))}
                      </div>
                      <div className="font-extrabold text-slate-700 text-lg">{btn.label}</div>
                    </button>
                  ))}
                </div>

                {current > 0 && (
                  <div className="flex flex-wrap justify-center gap-3 mt-10">
                    <button type="button" onClick={back} className="inline-flex items-center gap-2 px-5 h-11 rounded-xl text-slate-600 font-bold hover:bg-slate-50 border border-slate-200 cursor-pointer">
                      <Undo2 size={18} aria-hidden="true" /> السؤال السابق
                    </button>
                    <button type="button" onClick={resetTest} className="inline-flex items-center gap-2 px-5 h-11 rounded-xl text-slate-600 font-bold hover:bg-slate-50 border border-slate-200 cursor-pointer">
                      <RefreshCcw size={18} aria-hidden="true" /> البدء من جديد
                    </button>
                  </div>
                )}
                </>
                )}
              </div>
            ) : (
              <div>
                <div className="text-center mb-12">
                  <div className="mb-4 inline-block p-4 bg-green-50 rounded-full border border-green-100">
                    <CheckCircle2 className="text-green-600" size={48} aria-hidden="true" />
                  </div>
                  <h3 className="text-4xl font-extrabold mb-4 text-slate-900">تحليل الميول المهنية الشامل</h3>
                  <p className="text-slate-500 font-medium text-lg mb-8">النتيجة محفوظة في «مساري ديالي» على هذا الجهاز</p>
                  <div className="inline-flex items-center justify-center gap-4 px-10 py-5 bg-gradient-to-r from-primary to-blue-700 text-white rounded-[2rem] text-3xl font-black tracking-[0.2em] shadow-2xl shadow-primary/30" dir="ltr">
                    <Star className="text-secondary fill-secondary" aria-hidden="true" /> {result.code} <Star className="text-secondary fill-secondary" aria-hidden="true" />
                  </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 mb-16">
                  <div className="lg:col-span-2 space-y-6 bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100">
                    <h4 className="font-extrabold text-slate-800 text-xl mb-6 flex items-center gap-2">
                      <Target className="text-primary" aria-hidden="true" /> توزيع الميول الستة:
                    </h4>
                    <div className="grid gap-6">
                      {RIASEC_LETTERS.map((type) => {
                        const d = riasecProfiles[type];
                        const percentage = result.percents[type];
                        return (
                          <div key={type} className="space-y-2">
                            <div className="flex justify-between items-end px-1">
                              <div>
                                <span className="font-black text-slate-900">{d.short}</span>
                                <span className="text-xs text-slate-500 font-bold mr-2">{type}</span>
                              </div>
                              <span className="font-black text-primary tabular-nums">{percentage}%</span>
                            </div>
                            <div className="h-4 bg-slate-200 rounded-full overflow-hidden border border-white shadow-inner">
                              <div className={`h-full ${d.color} transition-[width] duration-1000 ease-out rounded-full`} style={{ width: `${percentage}%` }}></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-extrabold text-slate-800 text-xl mb-6">السمات المسيطرة:</h4>
                    {result.top.map((type, idx) => {
                      const d = riasecProfiles[type];
                      return (
                        <div key={type} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden">
                          <div className={`absolute top-0 right-0 w-2 h-full ${d.color}`} aria-hidden="true"></div>
                          <div className="flex items-start gap-4">
                            <div className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl text-white font-black text-2xl ${d.color} shadow-lg shadow-slate-200`}>
                              #{idx + 1}
                            </div>
                            <div>
                              <div className="font-black text-slate-900 text-lg mb-1">{d.name}</div>
                              <p className="text-sm font-medium text-slate-600 leading-relaxed">{d.detailed}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {pair && (
                  <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden mb-12">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full -ml-32 -mt-32" aria-hidden="true"></div>
                    <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                      <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-slate-900 font-black text-xs mb-6">
                          التحليل المعمق
                        </div>
                        <h4 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
                          أنت تصنف كـ: <br />
                          <span className="text-secondary">{pair.title}</span>
                        </h4>
                        <p className="text-slate-300 text-lg font-medium leading-relaxed mb-8">{pair.explanation}</p>
                        <h5 className="font-bold text-slate-200 mb-3 flex items-center gap-2"><Briefcase size={18} className="text-secondary" aria-hidden="true" /> مهن تناسبك:</h5>
                        <ul className="flex flex-wrap gap-2">
                          {careers.map((c) => (
                            <li key={c} className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-sm font-bold">{c}</li>
                          ))}
                        </ul>
                        <Link href="/metiers" className="inline-flex items-center gap-2 mt-5 text-secondary font-bold hover:underline min-h-11">
                          اكتشف تفاصيل هذه المهن في دليل المهن <ArrowLeft size={18} aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem]">
                        <h5 className="font-bold text-xl mb-6 flex items-center gap-3">
                          <GraduationCap className="text-secondary" aria-hidden="true" /> المسارات الموصى بها:
                        </h5>
                        <div className="grid gap-4">
                          {pair.paths.map((path, i) => (
                            <div key={path} className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl border border-white/10">
                              <div className="w-8 h-8 shrink-0 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">{i + 1}</div>
                              <span className="font-bold text-lg">{path}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mb-12">
                  <h4 className="font-extrabold text-slate-800 text-2xl mb-6">مؤسسات مغربية تناسب ميولك</h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {matches.map(({ school }) => {
                      const open = stream ? school.streams.includes(stream) : null;
                      return (
                        <Link
                          key={school.id}
                          href={`/ecoles/${school.id}`}
                          className="group p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-primary/30 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-black text-slate-900 text-lg">{school.fr}</span>
                            <ArrowLeft size={18} className="text-slate-400 group-hover:text-primary" aria-hidden="true" />
                          </div>
                          <div className="text-sm text-slate-600 font-medium mb-3">{school.name}</div>
                          {school.sector === "private" && (
                            <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-bold bg-violet-50 text-violet-800 ml-2">خاص / برسوم</span>
                          )}
                          {open !== null && (
                            <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-bold ${open ? "bg-emerald-50 text-emerald-800" : "bg-slate-200 text-slate-700"}`}>
                              {open ? "✓ متاحة لشعبتك" : "غير متاحة لشعبتك"}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/masari" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary text-white font-black text-lg hover:bg-blue-900 transition-colors shadow-lg shadow-primary/30">
                    <LayoutDashboard size={22} aria-hidden="true" /> عرض تقريري الكامل
                  </Link>
                  <button type="button" onClick={resetTest} className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-slate-200 text-slate-700 font-black text-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <RefreshCcw size={22} aria-hidden="true" /> إعادة الاختبار
                  </button>
                  <Link href="/simulateur" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-slate-200 text-slate-700 font-black text-lg hover:bg-slate-50 transition-colors">
                    احسب حظوظك <ArrowRight size={22} className="rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
