"use client";

import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { KEYS, OPEN_PROFILE_EVENT, useStoredString, writeString, type ProfileRole } from "@/lib/storage";
import { LogIn, GraduationCap, Map as MapIcon, User as UserIcon, Briefcase, FileUp, UserCheck, Camera, Loader2, ShieldCheck, X } from "lucide-react";
import { streams } from "@/data/streams";
import GoogleIcon from "./GoogleIcon";

// Profile window. The site is open to everyone: this only shows when the visitor asks for it
// (openProfile() from storage.ts), or once after a Google sign-in while the profile is incomplete.
export default function LoginGate({ accountsEnabled = false }: { accountsEnabled?: boolean }) {
  const storedName = useStoredString(KEYS.name);
  const storedAccount = useStoredString(KEYS.account);
  const storedLevel = useStoredString(KEYS.level);
  const storedRole = useStoredString(KEYS.role);
  const storedAvatar = useStoredString(KEYS.avatar);
  const isReady = storedName !== undefined; // undefined until localStorage has been read
  // Signed in with Google but the profile is not complete yet → ask for it once.
  const needsOnboarding = Boolean(storedAccount) && !storedLevel && storedRole !== "mentor";
  const [open, setOpen] = useState(false);

  // General states
  const [userType, setUserType] = useState<ProfileRole>("student");

  useEffect(() => {
    const onOpen = (e: Event) => {
      setUserType((e as CustomEvent<ProfileRole>).detail ?? "student");
      setOpen(true);
    };
    window.addEventListener(OPEN_PROFILE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PROFILE_EVENT, onOpen);
  }, []);

  const canClose = !needsOnboarding;
  useEffect(() => {
    if (!open || !canClose) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, canClose]);
  const [nameDraft, setName] = useState<string | null>(null);
  const name = nameDraft ?? storedName ?? "";
  const [avatarDraft, setUserAvatar] = useState<string>("");
  const userAvatar = avatarDraft || (storedAccount ? storedAvatar ?? "" : "");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Student states
  const [level, setLevel] = useState("");
  const [track, setTrack] = useState("");

  // Mentor states
  const [expYears, setExpYears] = useState("");
  const [certificateName, setCertificateName] = useState("");

  if (!isReady) return null; // Avoid hydration mismatch
  if (!needsOnboarding && !open) return null;

  const handleLevelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLevel(e.target.value);
    setTrack(""); // reset track on level change
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCertificateName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    // Validation
    if (userType === "student" && !level) return;
    if (userType === "mentor" && !expYears) return;
    setError("");
    setSubmitting(true);

    if (storedAccount) {
      // Signed in with Google: save the profile in the account so it is never asked again.
      try {
        const res = await fetch("/api/account", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, role: userType, level, track, mentorExp: expYears }),
        });
        if (!res.ok) throw new Error();
      } catch {
        setSubmitting(false);
        setError("تعذر حفظ المعلومات في حسابك. تحقق من الاتصال وحاول مرة أخرى.");
        return;
      }
    } else {
      try {
        await fetch("/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // The avatar stays on the device: it is never sent to the server.
          body: JSON.stringify({ name, level, track, userType, expYears, certificateName }),
        });
      } catch {
        // Offline or API unavailable: the profile is still kept locally below.
      }
    }

    localStorage.setItem(KEYS.role, userType);
    localStorage.setItem(KEYS.avatar, userAvatar);
    if (userType === "student") {
      localStorage.setItem(KEYS.level, level);
      localStorage.setItem(KEYS.track, track);
    } else {
      localStorage.setItem(KEYS.mentorExp, expYears);
      localStorage.setItem(KEYS.mentorCert, certificateName);
    }
    // Written last: every subscribed component switches to the new profile at once.
    writeString(KEYS.name, name);
    setSubmitting(false);
    setOpen(false);
  };

  const continueWithGoogle = () => {
    setGoogleLoading(true);
    signIn("google", { redirectTo: window.location.pathname }).catch(() => {
      setGoogleLoading(false);
      setError("تعذر الاتصال بـ Google. حاول مرة أخرى.");
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-xl flex justify-center items-center p-4"
      onClick={(e) => canClose && e.target === e.currentTarget && setOpen(false)}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="profile-title" className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden flex flex-col border border-white/40">

        {/* Header Decor */}
        <div className="bg-primary p-8 text-center text-white space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/20 rounded-full -ml-10 -mb-10"></div>
          {canClose && (
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="إغلاق"
              className="absolute top-3 left-3 z-20 w-11 h-11 flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X size={22} aria-hidden="true" />
            </button>
          )}

          <h2 id="profile-title" className="relative z-10 text-3xl font-extrabold tracking-tight">
            {needsOnboarding ? `مرحباً ${storedName ?? ""}` : userType === "mentor" ? "انضم كموجه" : "ملفك في مساري"}
          </h2>
          <p className="relative z-10 text-blue-100 font-medium text-sm leading-relaxed px-4">
            {needsOnboarding
              ? "أكمل معلوماتك مرة واحدة فقط: ستُحفظ في حسابك ولن نطلبها منك مجدداً، حتى من جهاز آخر."
              : userType === "mentor"
                ? "سجّل خبرتك لنتواصل معك عند إطلاق خدمة المواعيد مع التلاميذ."
                : "حدد مستواك وشعبتك لتحصل على نتائج ومدارس تناسبك."}
          </p>
          {!needsOnboarding && (
            <p className="relative z-10 text-blue-100/90 text-xs px-4">
              {accountsEnabled ? "ادخل بحساب Google لحفظ معلوماتك ونتائجك واسترجاعها من أي جهاز." : "بياناتك ونتائجك تُحفظ على هذا الجهاز فقط."}
            </p>
          )}
        </div>

        {/* Form Body */}
        <div className="p-8 overflow-y-auto max-h-[70vh]">
          {accountsEnabled && !storedAccount && (
            <div className="mb-8">
              <button
                type="button"
                onClick={continueWithGoogle}
                disabled={googleLoading}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-200 rounded-xl py-3.5 font-bold text-slate-800 text-lg hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {googleLoading ? <Loader2 size={22} className="animate-spin" aria-hidden="true" /> : <GoogleIcon />}
                المتابعة بحساب Google
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-2">
                <ShieldCheck size={14} className="text-accent" aria-hidden="true" /> نستعمل فقط اسمك، بريدك وصورتك ·{" "}
                <a href="/confidentialite" className="underline underline-offset-2 hover:text-primary">سياسة الخصوصية</a>
              </p>
              <div className="flex items-center gap-4 mt-6" aria-hidden="true">
                <div className="h-px bg-slate-200 flex-1"></div>
                <span className="text-sm font-bold text-slate-400">أو تابع بدون حساب</span>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>
            </div>
          )}

          {/* Avatar Upload */}
          <div className="flex flex-col items-center mb-8">
            <label className="relative cursor-pointer group">
              <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center transition-all group-hover:scale-105">
                {userAvatar ? (
                  <img src={userAvatar} alt="avatar" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                ) : (
                  <UserIcon size={40} className="text-slate-300" />
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={24} className="text-white" />
                </div>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
              <div className="absolute -bottom-1 -right-1 bg-secondary text-white p-2 rounded-full shadow-lg border-2 border-white">
                <Camera size={14} />
              </div>
            </label>
            <p className="text-xs font-bold text-slate-500 mt-3">صورة شخصية (اختياري)</p>
          </div>

          {/* Role Switcher */}
          <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-2 mb-8">
            <button
              onClick={() => setUserType("student")}
              className={`flex-1 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${userType === "student" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:bg-white/50"}`}
            >
              <GraduationCap size={20} /> أنا طالب
            </button>
            <button
              onClick={() => setUserType("mentor")}
              className={`flex-1 py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${userType === "mentor" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:bg-white/50"}`}
            >
              <UserCheck size={20} /> أنا موجه
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <UserIcon size={18} className="text-secondary" /> 
                {userType === "student" ? "الاسم الكامل" : "اسم الموجه بالكامل"}
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={userType === "student" ? "أدخل اسمك الكريم..." : "أدخل اسمك كما في الشهادة..."}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-slate-800 font-medium"
              />
            </div>

            {userType === "student" ? (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <GraduationCap size={18} className="text-secondary" /> المستوى الدراسي الحالي
                  </label>
                  <select
                    required
                    value={level}
                    onChange={handleLevelChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-slate-800 font-medium"
                  >
                    <option value="" disabled>-- اختر مرحلتك الدراسية --</option>
                    <option value="2">المستوى الإعدادي</option>
                    <option value="3">المستوى الثانوي (سلك البكالوريا)</option>
                    <option value="4">المستوى الجامعي (عالي)</option>
                  </select>
                </div>

                {(level === "2" || level === "3" || level === "4") && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                      <MapIcon size={18} className="text-secondary" aria-hidden="true" /> {level === "2" ? "الشعبة التي تفكر فيها" : "المسار المعرفي / الشعبة"}
                    </label>
                    <select
                      required
                      value={track}
                      onChange={(e) => setTrack(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-slate-800 font-medium"
                    >
                      <option value="" disabled>-- حدد مسارك الأساسي --</option>
                      {level === "4" ? (
                        <>
                          <option value="الطب والصيدلة">الطب والصيدلة وطب الأسنان (FMP)</option>
                          <option value="الهندسة">المدارس الهندسية العُليا (ENSA, ENSAM...)</option>
                          <option value="التجارة والتدبير">التجارة والتدبير (ENCG)</option>
                          <option value="العلوم والتقنيات">العلوم والتقنيات (FST)</option>
                          <option value="القانون">العلوم القانونية والسياسية (FSJES)</option>
                          <option value="الآداب">الآداب واللغات (FLSH)</option>
                          <option value="العلوم الإنسانية">العلوم الإنسانية (Sociology, Psycho...)</option>
                          <option value="الأقسام التحضيرية">الأقسام التحضيرية للمدارس العليا (CPGE)</option>
                          <option value="أخرى">أخرى</option>
                        </>
                      ) : (
                        streams.map((s) => (
                          <option key={s.code} value={s.label}>{s.short}</option>
                        ))
                      )}
                    </select>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Briefcase size={18} className="text-secondary" /> عدد سنوات الخبرة في التوجيه
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={expYears}
                    onChange={(e) => setExpYears(e.target.value)}
                    placeholder="مثال: 5"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-slate-800 font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <FileUp size={18} className="text-secondary" /> تحميل الشهادة المهنية
                  </label>
                  <label className="flex flex-col items-center justify-center w-full min-h-[100px] border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100/50 cursor-pointer transition-all hover:border-primary/40">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4">
                      {certificateName ? (
                        <p className="text-sm text-primary font-bold">{certificateName}</p>
                      ) : (
                        <>
                          <FileUp className="w-8 h-8 text-slate-400 mb-2" />
                          <p className="text-sm text-slate-500 font-medium">اضغط لرفع ملف الشهادة (PDF, Image)</p>
                        </>
                      )}
                    </div>
                    <input type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.png,.jpg,.jpeg" />
                  </label>
                </div>
              </>
            )}

            {error && (
              <p role="alert" className="text-rose-700 font-bold text-sm bg-rose-50 border border-rose-100 rounded-xl px-4 py-3">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-primary text-white pt-4 pb-3 rounded-xl font-bold text-xl hover:bg-blue-900 transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-3 mt-6 border border-blue-800 cursor-pointer disabled:opacity-70 disabled:cursor-wait"
            >
              <span>{needsOnboarding ? "حفظ والمتابعة" : userType === "student" ? "حفظ ملفي" : "إتمام التسجيل"}</span>
              {submitting ? <Loader2 size={22} className="mb-1 animate-spin" aria-hidden="true" /> : <LogIn size={22} className="mb-1" aria-hidden="true" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
