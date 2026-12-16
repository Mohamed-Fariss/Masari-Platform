"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Report } from "./Dashboard";
import { decodeReport } from "@/lib/share";

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** Shows the report packed in the URL hash (#r=...). */
export default function SharedReport() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => undefined);
  if (hash === undefined) return <div className="h-64" aria-busy="true"></div>;

  const encoded = new URLSearchParams(hash.slice(1)).get("r");
  const data = encoded ? decodeReport(encoded) : null;

  if (!data) {
    return (
      <div className="bg-white rounded-[2rem] p-10 border border-slate-100 text-center">
        <p className="font-black text-xl text-slate-900 mb-2">هذا الرابط غير صالح أو ناقص.</p>
        <p className="text-slate-600 font-medium mb-6">اطلب من صاحب التقرير أن ينسخ الرابط كاملاً من صفحة «مساري ديالي».</p>
        <Link href="/" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-900">
          اكتشف مساري <ArrowLeft size={16} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Report data={data} />
      <div className="bg-primary/5 border border-primary/15 rounded-[2rem] p-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="font-bold text-slate-800">تريد تقريراً مثل هذا؟ مساري مجاني وبدون تسجيل.</p>
        <Link href="/test" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-900">
          ابدأ اختبار الميول <ArrowLeft size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
