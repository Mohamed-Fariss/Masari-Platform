import Navigation from "@/components/Navigation";
import LoginGate from "@/components/LoginGate";
import SubjectAnalysis from "@/components/SubjectAnalysis";
import RiasecTest from "@/components/RiasecTest";
import Mentors from "@/components/Mentors";
import Footer from "@/components/Footer";
import { ArrowLeft, Compass, Target, BrainCircuit, Map as MapIcon, ChevronDown } from "lucide-react";

export default function Home() {
  return (
    <LoginGate>
      <main className="min-h-screen bg-slate-50 selection:bg-secondary/30 selection:text-primary pt-20">
        <Navigation />

        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-40">
          {/* Background decorations */}
          <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl mix-blend-multiply"></div>
          <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[30rem] h-[30rem] rounded-full bg-secondary/10 blur-3xl mix-blend-multiply"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Text Content */}
              <div className="max-w-2xl text-right z-10">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 text-primary font-bold text-sm mb-8 border border-primary/20 shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  الإصدار التجريبي 2.0 (التصميم الجديد)
                </div>
                
                <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2] mb-6">
                  ارسم مستقبلك بـ <span className="text-primary relative whitespace-nowrap">ثقة <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary hidden md:block" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 15 100 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg></span> وذكاء
                </h1>
                
                <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                  حلل نتائجك الدراسية، اكتشف ميولك المهنية (RIASEC)، واحصل على توصيات دقيقة تلائم مسارات التعليم المغربي.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <a href="#analysis" className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-900 transition-colors shadow-xl shadow-primary/20 flex items-center gap-3">
                    ابدأ تحليل مسارك <ArrowLeft size={20} />
                  </a>
                  <a href="#riasec" className="bg-white text-slate-700 px-8 py-4 rounded-xl text-lg font-bold border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors flex items-center gap-3 shadow-sm">
                    تعرف على التخصصات <Compass size={20} className="text-secondary" />
                  </a>
                </div>
              </div>

              {/* Visual Element */}
              <div className="relative z-10 hidden lg:block">
                <div className="bg-white border text-center border-slate-100 p-8 rounded-[2rem] shadow-2xl relative shadow-slate-200/50">
                  <div className="absolute top-4 right-4 bg-accent/10 text-accent text-xs font-bold px-4 py-1.5 rounded-full border border-accent/20">جاهز للتحليل</div>
                  <BrainCircuit size={56} className="text-primary mx-auto mb-6 mt-4 opacity-90" />
                  <h3 className="text-2xl font-bold mb-2 text-slate-800">كيف يعمل النظام؟</h3>
                  <p className="text-slate-500 text-sm mb-8 font-medium">يجمع النظام بين أدائك المدرسي وشخصيتك المهنية</p>
                  
                  <div className="space-y-4">
                    <div className="bg-slate-50 p-4 rounded-xl flex items-center gap-4 text-right border border-slate-100 hover:border-primary/20 transition-all cursor-pointer">
                      <div className="bg-blue-100 p-3 rounded-lg text-primary"><Target size={24} /></div>
                      <div>
                        <div className="font-bold text-slate-900 text-lg">اختبار الميول</div>
                        <div className="text-xs text-slate-500 font-medium">مبني على نموذج RIASEC المعتمد</div>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl flex items-center gap-4 text-right border border-slate-100 hover:border-secondary/20 transition-all cursor-pointer">
                      <div className="bg-orange-100 p-3 rounded-lg text-secondary"><MapIcon size={24} /></div>
                      <div>
                        <div className="font-bold text-slate-900 text-lg">الخريطة الأكاديمية</div>
                        <div className="text-xs text-slate-500 font-medium">تتوافق مع شروط الولوج للمدارس العليا</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll Indicator */}
        <div className="flex justify-center pb-12 opacity-50 hidden md:flex animate-bounce">
          <ChevronDown size={32} />
        </div>

        {/* Platform Introduction Section */}
        <section id="about" className="py-20 bg-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-bold text-xs mb-6 border border-secondary/20">
              <Compass size={14} /> عن منصة مساري
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight">
              مرحباً بكم في منصة <span className="text-primary italic">مساري</span>
            </h2>
            
            <div className="relative">
              <div className="absolute -left-4 -top-4 text-slate-200 opacity-50">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H10.017V21H14.017ZM4.017 21L4.017 18C4.017 16.8954 4.91243 16 6.017 16H9.017C9.56928 16 10.017 15.5523 10.017 15V9C10.017 8.44772 9.56928 8 9.017 8H5.017C4.46472 8 4.017 8.44772 4.017 9V12C4.017 12.5523 3.56928 13 3.017 13H0.0170001V21H4.017Z" /></svg>
              </div>
              
              <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-medium mb-10 text-right dir-rtl">
                تم تطوير منصة <strong className="text-primary">مساري</strong> لتكون الرفيق الذكي لكل طالب مغربي في رحلته الدراسية. نحن ندرك التحديات الكبيرة التي يواجهها التلاميذ والطلبة عند اختيار تخصصاتهم، لذا صممنا هذا الفضاء لمساندتكم في اكتشاف ميولاتكم، تحليل مؤهلاتكم، وربطها بأفضل الفرص المتاحة في المدارس العليا والجامعات المغربية بكل دقة ووضوح. إن هدفنا هو تمزيق حواجز الحيرة ومساعدتكم على رسم مسار مهني ناجح يليق بطموحاتكم.
              </p>
              
              <div className="flex justify-center gap-6 opacity-30">
                <div className="w-12 h-1 bg-primary rounded-full"></div>
                <div className="w-4 h-1 bg-secondary rounded-full"></div>
                <div className="w-12 h-1 bg-primary rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -ml-32 -mb-32"></div>
        </section>

        {/* Main Sections */}
        <SubjectAnalysis />
        <RiasecTest />
        <Mentors />

        {/* Footer */}
        <Footer />
      </main>
    </LoginGate>
  );
}
