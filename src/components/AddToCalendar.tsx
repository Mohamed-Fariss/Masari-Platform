"use client";

import { CalendarPlus } from "lucide-react";
import type { CalendarEvent } from "@/data/calendar";
import { buildIcs, downloadIcs, nextOccurrence, type IcsReminder } from "@/lib/ics";
import { SITE_URL } from "@/lib/seo";

function toReminder(e: CalendarEvent): IcsReminder | null {
  if (!e.remind) return null;
  const date = nextOccurrence(e.remind.month, e.remind.day);
  return {
    uid: `${e.id}-${date.getFullYear()}`,
    date,
    title: `تذكير مساري: ${e.title}`,
    description: `${e.detail}\n\nهذا تذكير للتحقق من المواعيد الرسمية، وليس آخر أجل. ${e.link ? `البوابة: ${e.link.url}` : ""}\n${SITE_URL}/calendrier`,
    url: e.link?.url ?? `${SITE_URL}/calendrier`,
  };
}

const buttonClass =
  "inline-flex items-center gap-2 rounded-xl font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

/** Downloads a .ics reminder for one event, or for every event when `events` has several. */
export default function AddToCalendar({ events, label, variant = "small" }: { events: CalendarEvent[]; label: string; variant?: "small" | "large" }) {
  const reminders = events.map(toReminder).filter((r): r is IcsReminder => r !== null);
  if (reminders.length === 0) return null;

  const onClick = () => {
    const name = reminders.length === 1 ? `masari-${events.find((e) => e.remind)!.id}.ics` : "masari-calendrier.ics";
    downloadIcs(name, buildIcs(reminders));
  };

  return variant === "large" ? (
    <button type="button" onClick={onClick} className={`${buttonClass} px-5 h-12 bg-primary text-white hover:bg-blue-900 shadow-lg shadow-primary/20`}>
      <CalendarPlus size={20} aria-hidden="true" /> {label}
    </button>
  ) : (
    <button type="button" onClick={onClick} className={`${buttonClass} px-3 min-h-11 text-sm border border-primary/20 text-primary hover:bg-primary/5`}>
      <CalendarPlus size={16} aria-hidden="true" /> {label}
    </button>
  );
}

