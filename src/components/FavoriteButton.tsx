"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useFavorites } from "@/lib/storage";

export default function FavoriteButton({ id, name, compact = false }: { id: string; name: string; compact?: boolean }) {
  const { favorites, toggle, loaded } = useFavorites();
  const active = favorites.includes(id);
  const Icon = active ? BookmarkCheck : Bookmark;

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => toggle(id)}
        disabled={!loaded}
        aria-pressed={active}
        aria-label={active ? `إزالة ${name} من مدارسي المفضلة` : `إضافة ${name} إلى مدارسي المفضلة`}
        title={active ? "في قائمتي" : "أضف إلى قائمتي"}
        className={`w-11 h-11 shrink-0 rounded-xl border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          active ? "bg-secondary/15 border-secondary/40 text-orange-700" : "bg-white border-slate-200 text-slate-500 hover:text-primary hover:border-primary/30"
        }`}
      >
        <Icon size={20} aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      disabled={!loaded}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        active ? "bg-secondary/15 border-secondary/40 text-orange-800" : "bg-white border-slate-200 text-slate-700 hover:border-primary/30"
      }`}
    >
      <Icon size={20} aria-hidden="true" /> {active ? "ضمن مدارسي المفضلة" : "أضف إلى مدارسي المفضلة"}
    </button>
  );
}
