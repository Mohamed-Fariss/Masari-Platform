"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { User, Menu, X, LogOut } from "lucide-react";
import { KEYS, openProfile, removeKeys, useProfile } from "@/lib/storage";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/test", label: "اختبار الميول" },
  { href: "/analyse", label: "تحليل النقط" },
  { href: "/simulateur", label: "محاكي القبول" },
  { href: "/ecoles", label: "دليل المدارس" },
  { href: "/calendrier", label: "التقويم" },
  { href: "/masari", label: "مساري ديالي" },
];

export default function Navigation() {
  const { name, avatar, account } = useProfile();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const handleLogout = async () => {
    const message = account
      ? "سيتم تسجيل خروجك من هذا الجهاز. معلوماتك ونتائجك تبقى محفوظة في حسابك."
      : "سيتم حذف بياناتك ونتائجك المحفوظة على هذا الجهاز. هل تريد المتابعة؟";
    if (!window.confirm(message)) return;
    removeKeys(Object.values(KEYS));
    if (account) {
      await signOut({ redirectTo: "/" });
      return;
    }
    window.location.href = "/";
  };

  return (
    <nav className="fixed w-full z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm top-0 print:hidden" aria-label="القائمة الرئيسية">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center gap-4">
          <Link href="/" className="flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <div className="w-12 h-12 bg-primary flex items-center justify-center text-white font-bold text-2xl rounded-2xl shadow-lg shadow-primary/30" aria-hidden="true">
              م
            </div>
            <span className="font-extrabold text-3xl text-slate-900 tracking-tight leading-none pt-2">مساري</span>
          </Link>

          <div className="hidden xl:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`px-3 py-2 rounded-xl font-bold text-base whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive(l.href) ? "text-primary bg-primary/5" : "text-slate-600 hover:text-primary"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-3">
            {name ? (
              <>
                <Link href="/masari" className="bg-accent/10 text-emerald-800 px-4 py-1.5 rounded-full font-bold flex items-center gap-3 border border-accent/20 hover:bg-accent/15 transition-colors">
                  <span className="w-9 h-9 rounded-full bg-white border-2 border-accent/20 overflow-hidden flex items-center justify-center">
                    {avatar ? <img src={avatar} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" /> : <User size={18} aria-hidden="true" />}
                  </span>
                  <span className="pt-1 max-w-[10rem] truncate">{name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-3 text-rose-600 hover:bg-rose-50 rounded-2xl border border-rose-100 transition-colors shadow-sm cursor-pointer"
                  title="تسجيل الخروج"
                  aria-label="تسجيل الخروج"
                >
                  <LogOut size={20} aria-hidden="true" />
                </button>
              </>
            ) : name === null ? (
              <button
                type="button"
                onClick={() => openProfile()}
                className="bg-primary text-white px-6 py-2.5 rounded-full hover:bg-blue-900 transition font-bold shadow-md shadow-primary/20 pt-3 whitespace-nowrap cursor-pointer"
              >
                تسجيل الدخول
              </button>
            ) : null}
          </div>

          <div className="xl:hidden flex items-center gap-2">
            {name === null && (
              <button
                type="button"
                onClick={() => openProfile()}
                className="bg-primary text-white px-4 h-11 rounded-xl font-bold text-sm whitespace-nowrap cursor-pointer"
              >
                تسجيل الدخول
              </button>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="w-11 h-11 flex items-center justify-center text-slate-600 border border-slate-200 rounded-xl cursor-pointer"
              aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="xl:hidden bg-white border-b border-gray-100 p-4 absolute w-full shadow-lg">
          <div className="flex flex-col space-y-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`font-bold text-lg p-3 rounded-xl ${isActive(l.href) ? "text-primary bg-primary/5" : "text-slate-700 hover:bg-slate-50"}`}
              >
                {l.label}
              </Link>
            ))}
            {name && (
              <button
                onClick={handleLogout}
                className="text-rose-600 font-bold text-lg p-3 hover:bg-rose-50 rounded-xl flex items-center gap-2 mt-4 border-t border-gray-100 pt-6 cursor-pointer"
              >
                <LogOut size={20} aria-hidden="true" /> تسجيل الخروج
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
