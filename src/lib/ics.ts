// Minimal iCalendar (.ics) writer for all-day reminders (RFC 5545).

export type IcsReminder = {
  uid: string;
  date: Date; // local calendar day of the reminder
  title: string;
  description: string;
  url?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const day = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const stamp = (d: Date) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

const escape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

// Lines longer than 75 octets are folded; Arabic letters take 2 bytes, so count bytes, not characters.
function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = enc.encode(ch).length;
    if (bytes + size > (out.length ? 74 : 75)) {
      out.push(current);
      current = "";
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  out.push(current);
  return out.join("\r\n ");
}

export function buildIcs(reminders: IcsReminder[]): string {
  const now = stamp(new Date());
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Masari//Calendrier//AR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  for (const r of reminders) {
    const end = new Date(r.date);
    end.setDate(end.getDate() + 1);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${r.uid}@masari`,
      `DTSTAMP:${now}`,
      `DTSTART;VALUE=DATE:${day(r.date)}`,
      `DTEND;VALUE=DATE:${day(end)}`,
      `SUMMARY:${escape(r.title)}`,
      `DESCRIPTION:${escape(r.description)}`,
      ...(r.url ? [`URL:${r.url}`] : []),
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escape(r.title)}`,
      "TRIGGER;RELATED=START:PT9H", // 09:00 on the day
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

/** The next time `month`/`day` comes round, today included. */
export function nextOccurrence(month: number, dayOfMonth: number, from = new Date()): Date {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const d = new Date(from.getFullYear(), month - 1, dayOfMonth);
  if (d < today) d.setFullYear(d.getFullYear() + 1);
  return d;
}

export function downloadIcs(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
