import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary flex items-center justify-center text-white font-bold text-xl rounded-xl shadow-lg">
                م
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight pt-1">مساري</span>
            </div>
            <p className="text-slate-400 font-medium leading-relaxed max-w-md mb-8">
              المنصة المغربية الأولى والتفاعلية لتوجيه الطلاب والتلاميذ نحو مساراتهم الأكاديمية والمهنية بكل ثقة، باستخدام أحدث أدوات التحليل والذكاء الاصطناعي.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-primary transition-colors rounded-xl flex items-center justify-center text-slate-300 hover:text-white border border-slate-700">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-primary transition-colors rounded-xl flex items-center justify-center text-slate-300 hover:text-white border border-slate-700">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-primary transition-colors rounded-xl flex items-center justify-center text-slate-300 hover:text-white border border-slate-700">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-3 text-slate-400 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors flex gap-2 items-center"><span className="text-primary">•</span> الرئيسية</a></li>
              <li><a href="#analysis" className="hover:text-primary transition-colors flex gap-2 items-center"><span className="text-primary">•</span> تحليل المسار</a></li>
              <li><a href="#riasec" className="hover:text-primary transition-colors flex gap-2 items-center"><span className="text-primary">•</span> اختبار RIASEC</a></li>
              <li><a href="#mentorship" className="hover:text-primary transition-colors flex gap-2 items-center"><span className="text-primary">•</span> الاستشارة الأكاديمية</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">تواصل معنا</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors text-primary group-hover:text-white">
                  <Mail size={18} />
                </div>
                contact@massari.ma
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors text-primary group-hover:text-white">
                  <Phone size={18} />
                </div>
                <span dir="ltr">+212 500-000000</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors text-primary group-hover:text-white">
                  <MapPin size={18} />
                </div>
                تيكنوبارك، الدار البيضاء
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 font-medium text-sm">
            © {new Date().getFullYear()} منصة مساري. جميع الحقوق محفوظة لطلاب المغرب.
          </p>
          <div className="flex gap-4 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">سياسة الخصوصية</a>
            <span>|</span>
            <a href="#" className="hover:text-slate-300 transition-colors">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
