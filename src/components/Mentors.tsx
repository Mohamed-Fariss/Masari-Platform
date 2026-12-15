"use client";

import { UserCheck, GraduationCap, MessageCircle } from "lucide-react";
import { openProfile } from "@/lib/storage";

// No made-up profiles: until real counsellors have joined, this section recruits them.
const roles = [
  { icon: UserCheck, title: "موجه أو مستشار في التوجيه", desc: "خبرتك في التوجيه التربوي أو الجامعي" },
  { icon: GraduationCap, title: "طالب أو خريج مدرسة عليا", desc: "تجربتك في ENSA، الطب، ENCG، CPGE وغيرها" },
];

export default function Mentors() {
  return (
    <section id="mentorship" aria-labelledby="mentors-title" className="py-16 md:py-20 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/40 rounded-full blur-3xl" aria-hidden="true"></div>

          <div className="relative grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-3">
              <p className="inline-flex items-center gap-2 bg-white/10 text-blue-100 px-4 py-1.5 rounded-full font-bold text-sm mb-5">
                <MessageCircle size={16} aria-hidden="true" /> مواعيد مع موجهين — قريباً
              </p>
              <h2 id="mentors-title" className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">ساعد تلميذاً في اختيار مساره</h2>
              <p className="text-slate-300 font-medium leading-relaxed mb-6">
                نبني شبكة من الموجهين والطلبة القدامى ليجيبوا عن أسئلة التلاميذ. سجّل اهتمامك وسنتواصل معك عند إطلاق الخدمة.
              </p>
              <button
                type="button"
                onClick={() => openProfile("mentor")}
                className="bg-white text-slate-900 px-6 h-12 rounded-xl font-bold hover:bg-blue-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
              >
                انضم كموجه
              </button>
            </div>

            <ul className="md:col-span-2 space-y-3">
              {roles.map((r) => (
                <li key={r.title} className="flex gap-4 bg-white/5 border border-white/10 rounded-2xl p-4">
                  <r.icon size={24} className="text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <span className="block font-bold">{r.title}</span>
                    <span className="block text-sm text-slate-300">{r.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
