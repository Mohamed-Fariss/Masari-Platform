"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Brain, Calculator, School, LayoutDashboard } from "lucide-react";

// Phone and tablet navigation: the five main destinations, always one tap away.
const items = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/test", label: "الميول", icon: Brain },
  { href: "/simulateur", label: "المحاكي", icon: Calculator },
  { href: "/ecoles", label: "المدارس", icon: School },
  { href: "/masari", label: "مساري", icon: LayoutDashboard },
];

export default function BottomNav() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      aria-label="التنقل السريع"
      className="xl:hidden print:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5 h-16">
        {items.map((it) => {
          const active = isActive(it.href);
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={`h-full flex flex-col items-center justify-center gap-1 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:bg-primary/5 ${
                  active ? "text-primary" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${active ? "bg-primary/10" : ""}`}>
                  <it.icon size={22} strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
                </span>
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
