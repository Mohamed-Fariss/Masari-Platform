"use client";

import { useState, useEffect } from "react";
import { User, Menu, X, LogOut } from "lucide-react";

export default function Navigation() {
  const [userName, setUserName] = useState<string | null>(null);
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const name = localStorage.getItem("masari_user_name");
    const avatar = localStorage.getItem("masari_user_avatar");
    if (name) setUserName(name);
    if (avatar) setUserAvatar(avatar);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("masari_user_name");
    localStorage.removeItem("masari_user_level");
    localStorage.removeItem("masari_user_track");
    localStorage.removeItem("masari_user_role");
    localStorage.removeItem("masari_user_avatar");
    localStorage.removeItem("masari_mentor_exp");
    localStorage.removeItem("masari_mentor_cert");
    window.location.reload();
  };

  return (
    <nav className="fixed w-full z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary flex items-center justify-center text-white font-bold text-2xl rounded-2xl shadow-lg shadow-primary/30">
              م
            </div>
            <span className="font-extrabold text-3xl text-slate-900 tracking-tight leading-none pt-2">مساري</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-slate-600 hover:text-primary transition font-bold text-lg">الرئيسية</a>
            <a href="#analysis" className="text-slate-600 hover:text-primary transition font-bold text-lg">تحليل المسار</a>
            <a href="#riasec" className="text-slate-600 hover:text-primary transition font-bold text-lg">اختبار التوجيه</a>
            <a href="#mentorship" className="text-slate-600 hover:text-primary transition font-bold text-lg">الاستشارة</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {userName ? (
              <div className="flex items-center gap-3">
                <div className="bg-accent/10 text-accent px-4 py-1.5 rounded-full font-bold flex items-center gap-3 border border-accent/20">
                  <div className="w-9 h-9 rounded-full bg-white border-2 border-accent/20 overflow-hidden flex items-center justify-center">
                    {userAvatar ? (
                      <img src={userAvatar} alt="user" className="w-full h-full object-cover" />
                    ) : (
                      <User size={18} />
                    )}
                  </div>
                  <span className="pt-1">{userName}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-3 text-rose-500 hover:bg-rose-50 rounded-2xl border border-rose-100 transition-colors shadow-sm"
                  title="تسجيل الخروج"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button className="bg-primary text-white px-8 py-2.5 rounded-full hover:bg-blue-900 transition font-bold shadow-md shadow-primary/20 pt-3">
                تسجيل الدخول
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600 border border-slate-200 rounded-xl">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-4 absolute w-full shadow-lg">
          <div className="flex flex-col space-y-2">
            <a href="#" className="text-slate-700 font-bold text-lg p-3 hover:bg-slate-50 rounded-xl">الرئيسية</a>
            <a href="#analysis" className="text-slate-700 font-bold text-lg p-3 hover:bg-slate-50 rounded-xl">تحليل المسار</a>
            <a href="#riasec" className="text-slate-700 font-bold text-lg p-3 hover:bg-slate-50 rounded-xl">اختبار التوجيه</a>
            <a href="#mentorship" className="text-slate-700 font-bold text-lg p-3 hover:bg-slate-50 rounded-xl">الاستشارة</a>
            <button 
              onClick={handleLogout}
              className="text-rose-600 font-bold text-lg p-3 hover:bg-rose-50 rounded-xl flex items-center gap-2 mt-4 border-t border-gray-100 pt-6"
            >
              <LogOut size={20} /> تسجيل الخروج
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
