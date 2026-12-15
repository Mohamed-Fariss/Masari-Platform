import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Navigation from "./Navigation";
import Footer from "./Footer";

export default function PageShell({
  badge,
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  badge: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navigation />
      <main id="main" className="min-h-screen bg-slate-50 pt-20 print:pt-0 print:bg-white">
        <header className="relative overflow-hidden pt-16 pb-12 print:pt-4 print:pb-4">
          <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl print:hidden" aria-hidden="true"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm mb-6 print:hidden">
              <Icon size={18} aria-hidden="true" /> {badge}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">{title}</h1>
            <p className="text-slate-600 font-medium text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 print:pb-0">{children}</div>
      </main>
      <Footer />
    </>
  );
}

export function Disclaimer({ children }: { children: ReactNode }) {
  return (
    <p role="note" className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl px-5 py-4 text-sm font-medium leading-relaxed">
      {children}
    </p>
  );
}
