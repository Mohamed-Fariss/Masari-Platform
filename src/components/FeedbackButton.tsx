"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, Loader2, MessageSquareWarning, X } from "lucide-react";

const KINDS = [
  { id: "bug", label: "مشكل في الموقع" },
  { id: "data", label: "معلومة غير صحيحة" },
  { id: "idea", label: "اقتراح" },
] as const;
const MAX = 1000;

/** "ملاحظة / مشكل": anonymous feedback stored in the database (no name, no email). */
export default function FeedbackButton({ className = "" }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [kind, setKind] = useState<(typeof KINDS)[number]["id"]>("bug");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const open = () => {
    setState("idle");
    setError("");
    dialog.current?.showModal();
  };

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    setState("sending");
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, message, page: pathname, website }),
    }).catch(() => null);
    if (res?.ok) {
      setState("sent");
      setMessage("");
    } else {
      const data = await res?.json().catch(() => null);
      setError(data?.error ?? "تعذر الإرسال. حاول مرة أخرى.");
      setState("error");
    }
  };

  return (
    <>
      <button type="button" onClick={open} className={`inline-flex items-center gap-2 cursor-pointer ${className}`}>
        <MessageSquareWarning size={18} aria-hidden="true" /> ملاحظة / مشكل
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="feedback-title"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-[2rem] p-0 backdrop:bg-slate-900/60 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 md:p-8 text-right" dir="rtl">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h2 id="feedback-title" className="text-2xl font-black text-slate-900">ساعدنا نحسّن مساري</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="إغلاق" className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer">
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          {state === "sent" ? (
            <div className="text-center py-6">
              <CheckCircle2 size={48} className="mx-auto text-emerald-600 mb-3" aria-hidden="true" />
              <p className="font-black text-lg text-slate-900 mb-1">شكراً، توصلنا بملاحظتك.</p>
              <p className="text-slate-600 font-medium">نقرأ كل الملاحظات لتحسين الموقع.</p>
            </div>
          ) : (
            <form onSubmit={send} className="space-y-5">
              <fieldset>
                <legend className="font-bold text-slate-800 mb-2">نوع الملاحظة</legend>
                <div className="flex flex-wrap gap-2">
                  {KINDS.map((k) => (
                    <label key={k.id} className={`px-4 h-11 inline-flex items-center rounded-full border font-bold text-sm cursor-pointer has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary ${kind === k.id ? "bg-primary text-white border-primary" : "bg-white text-slate-700 border-slate-200"}`}>
                      <input type="radio" name="kind" value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} className="sr-only" />
                      {k.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="feedback-message" className="block font-bold text-slate-800 mb-2">ملاحظتك</label>
                <textarea
                  id="feedback-message"
                  required
                  minLength={3}
                  maxLength={MAX}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={kind === "data" ? "مثال: عتبة ENSA لشعبة PC في 2026 هي... (المصدر: ...)" : "اكتب ما لاحظته..."}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                />
                <p className="text-xs text-slate-500 mt-1 tabular-nums">{message.length} / {MAX} · لا تكتب اسمك أو رقم هاتفك.</p>
              </div>
              {/* Honeypot for bots: hidden from people and screen readers. */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {state === "error" && <p role="alert" className="text-rose-700 font-bold text-sm">{error}</p>}
              <button
                type="submit"
                disabled={state === "sending"}
                className="w-full h-12 rounded-xl bg-primary text-white font-black hover:bg-blue-900 transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                {state === "sending" && <Loader2 size={20} className="animate-spin" aria-hidden="true" />} إرسال
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
