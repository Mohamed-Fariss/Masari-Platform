import { NextResponse } from "next/server";
import { sql, ensureSchema } from "@/lib/db";

// POST { kind, message, page, website } → store one anonymous feedback message.
// Read them in the Neon console: SELECT * FROM masari_feedback ORDER BY created_at DESC;
const KINDS = ["bug", "data", "idea"] as const;
const MAX_MESSAGE = 1000;

export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) return NextResponse.json({ error: "غير متاح حالياً" }, { status: 503 });

  let body: { kind?: unknown; message?: unknown; page?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }

  // Honeypot: the "website" field is hidden from people, so only bots fill it in.
  if (typeof body.website === "string" && body.website !== "") return NextResponse.json({ ok: true });

  const kind = typeof body.kind === "string" && (KINDS as readonly string[]).includes(body.kind) ? body.kind : null;
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const page = typeof body.page === "string" ? body.page.slice(0, 200) : null;
  if (!kind || message.length < 3) return NextResponse.json({ error: "اكتب ملاحظتك أولاً" }, { status: 400 });
  if (message.length > MAX_MESSAGE) return NextResponse.json({ error: "الرسالة طويلة جداً" }, { status: 413 });

  try {
    await ensureSchema();
    await sql()`INSERT INTO masari_feedback (kind, message, page) VALUES (${kind}, ${message}, ${page})`;
  } catch {
    return NextResponse.json({ error: "تعذر الإرسال" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
