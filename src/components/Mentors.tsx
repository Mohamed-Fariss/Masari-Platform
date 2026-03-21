import { MessageCircle, Award, Star, Clock, UserCheck } from "lucide-react";

export default function Mentors() {
  const mentors = [
    {
      name: "أحمد المراكشي",
      role: "خبير توجيه تربوي",
      experience: "12 سنة",
      tags: ["CPGE", "Engineering", "Orientation"],
      color: "bg-blue-100 text-blue-700 border-blue-200",
      avatar: "11",
      type: "خبير توجيه"
    },
    {
      name: "سارة الفاسية",
      role: "طالبة قديمة - طب (Alumni)",
      experience: "4 سنوات",
      tags: ["FMPR", "Residency", "Medicine"],
      color: "bg-green-100 text-green-700 border-green-200",
      avatar: "5",
      type: "طالب قديم"
    },
    {
      name: "يوسف التطواني",
      role: "خبير في التوجيه الجامعي",
      experience: "8 سنوات",
      tags: ["FSJES", "Doctorate", "Economics"],
      color: "bg-purple-100 text-purple-700 border-purple-200",
      avatar: "3",
      type: "خبير توجيه"
    }
  ];

  return (
    <section id="mentorship" className="py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
      {/* Bg Decor */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full font-bold text-sm mb-6">
            <UserCheck size={18} /> شبكة التوجيه المغربية
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            تواصل مع خبير توجيه أو طالب قديم
          </h2>
          <p className="text-slate-600 font-medium text-lg max-w-2xl mx-auto">
            استفد من خبرة الموجهين المحترفين وتجارب الطلبة القدامى (Alumni) في المدارس العليا المغربية
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {mentors.map((mentor, idx) => (
            <div key={idx} className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100 group transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 relative">
              
              {/* Type Badge */}
              <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-100 text-xs font-black text-slate-800 shadow-sm">
                {mentor.type}
              </div>

              <div className="h-32 bg-slate-800 relative">
                <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTIwIDIwTDEwIDEwbTEwIDEwbDEwIDEwbS0xMC0xMGwxMC0xMG0tMTAgMTBMMTAgMzAiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPg==')]"></div>
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent"></div>
              </div>

              <div className="px-8 pb-8 relative text-center">
                <div className="relative -top-12 mb-[-30px]">
                  <img
                    src={`https://i.pravatar.cc/150?img=${mentor.avatar}`}
                    alt="mentor"
                    className="w-24 h-24 rounded-3xl border-4 border-white shadow-xl mx-auto rotate-3 group-hover:rotate-0 transition-transform object-cover"
                  />
                </div>
                
                <div className="pt-10">
                  <h3 className="font-extrabold text-xl text-slate-900 flex justify-center items-center gap-1 group-hover:text-primary transition-colors">
                    {mentor.name} <Star size={16} className="text-secondary fill-secondary" />
                  </h3>
                  <p className="text-slate-500 font-medium mt-1 mb-3 text-sm">{mentor.role}</p>

                  <div className="inline-flex items-center gap-1.5 bg-slate-50 text-slate-600 px-3 py-1 rounded-full text-xs font-bold mb-5 border border-slate-100">
                    <Clock size={14} className="text-secondary" /> الخبرة: {mentor.experience}
                  </div>
                  
                  <div className="flex justify-center flex-wrap gap-2 mb-8">
                    {mentor.tags.map((tag, i) => (
                      <span key={i} className={`px-3 py-1 font-bold rounded-xl border text-[10px] uppercase tracking-wider ${mentor.color}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button className="w-full bg-primary text-white py-4 rounded-2xl font-black text-base flex justify-center items-center gap-2 transition-all shadow-[0_8px_20px_-5px_rgba(37,99,235,0.3)] hover:shadow-primary/40 active:scale-95">
                    <MessageCircle size={18} /> تواصل الآن
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
