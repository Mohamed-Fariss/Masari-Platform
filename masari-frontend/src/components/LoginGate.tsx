"use client";

import { useState, useEffect } from "react";
import { LogIn, GraduationCap, Map as MapIcon, User as UserIcon, Briefcase, FileUp, Users, UserCheck, Camera } from "lucide-react";

export default function LoginGate({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // General states
  const [userType, setUserType] = useState<"student" | "mentor">("student");
  const [name, setName] = useState("");
  const [userAvatar, setUserAvatar] = useState<string>("");
  
  // Student states
  const [level, setLevel] = useState("");
  const [track, setTrack] = useState("");

  // Mentor states
  const [expYears, setExpYears] = useState("");
  const [certificateName, setCertificateName] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("masari_user_name");
    if (stored) {
      setIsLoggedIn(true);
    }
    setIsReady(true);
  }, []);

  if (!isReady) return null; // Avoid hydration mismatch

  if (isLoggedIn) {
    return <>{children}</>;
  }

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

    try {
      // Connect to the legacy backend
      await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, level, track, userType, expYears, certificateName, userAvatar }),
      });
      
      localStorage.setItem("masari_user_name", name);
      localStorage.setItem("masari_user_role", userType);
      localStorage.setItem("masari_user_avatar", userAvatar);
      
      if (userType === "student") {
        localStorage.setItem("masari_user_level", level);
        localStorage.setItem("masari_user_track", track);
      } else {
        localStorage.setItem("masari_mentor_exp", expYears);
        localStorage.setItem("masari_mentor_cert", certificateName);
      }

      setIsLoggedIn(true);
      window.location.reload(); 
    } catch (err) {
      // Fallback local storage
      localStorage.setItem("masari_user_name", name);
      localStorage.setItem("masari_user_role", userType);
      localStorage.setItem("masari_user_avatar", userAvatar);
      
      if (userType === "student") {
        localStorage.setItem("masari_user_level", level);
        localStorage.setItem("masari_user_track", track);
      } else {
        localStorage.setItem("masari_mentor_exp", expYears);
        localStorage.setItem("masari_mentor_cert", certificateName);
      }

      setIsLoggedIn(true);
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-xl flex justify-center items-center p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden flex flex-col border border-white/40">
        
        {/* Header Decor */}
        <div className="bg-primary p-8 text-center text-white space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/20 rounded-full -ml-10 -mb-10"></div>
          
          <h2 className="relative z-10 text-3xl font-extrabold tracking-tight">مرحباً بك في مساري</h2>
          <p className="relative z-10 text-blue-100 font-medium text-sm leading-relaxed px-4">
            تم تطوير منصة مساري لمساندة الطلبة المغاربة في التوجيه واختيار المسار الدراسي والمهني المناسب لميولاتهم وقدراتهم بنجاح.
          </p>
        </div>

        {/* Form Body */}
        <div className="p-8 overflow-y-auto max-h-[70vh]">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center mb-8">
            <label className="relative cursor-pointer group">
              <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center transition-all group-hover:scale-105">
                {userAvatar ? (
                  <img src={userAvatar} alt="avatar" className="w-full h-full object-cover" />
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
            <p className="text-[10px] font-bold text-slate-400 mt-3 uppercase tracking-widest">تحميل الصورة الشخصية</p>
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
                    <option value="1">المستوى الابتدائي</option>
                    <option value="2">المستوى الإعدادي</option>
                    <option value="3">المستوى الثانوي (سلك البكالوريا)</option>
                    <option value="4">المستوى الجامعي (عالي)</option>
                  </select>
                </div>

                {(level === "2" || level === "3" || level === "4") && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                      <MapIcon size={18} className="text-secondary" /> المسار المعرفي / الشعبة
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
                        <>
                          <option value="العلوم الرياضية">شعبة العلوم الرياضية</option>
                          <option value="العلوم التجريبية">شعبة العلوم التجريبية (PC, SVT)</option>
                          <option value="العلوم الاقتصادية">شعبة العلوم الاقتصادية والتدبير</option>
                          <option value="الآداب والعلوم الإنسانية">شعبة الآداب والعلوم الإنسانية</option>
                          <option value="التعليم الأصيل">التعليم الأصيل</option>
                          <option value="بكلوريا مهنية">الباكالوريا المهنية</option>
                        </>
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

            <button
              type="submit"
              className="w-full bg-primary text-white pt-4 pb-3 rounded-xl font-bold text-xl hover:bg-blue-900 transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-3 mt-6 border border-blue-800"
            >
              <span>{userType === "student" ? "ابدأ تجربتك" : "إتمام التسجيل"}</span>
              <LogIn size={22} className="mb-1" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
