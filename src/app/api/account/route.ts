import { NextResponse } from "next/server";
import { auth, accountsEnabled } from "@/auth";
import { sql, upsertAccount, findAccountId, DATA_KEYS, type AccountProfile } from "@/lib/db";

// GET    → current account: { enabled, user, profile, data }
// PUT    → save the profile fields (name, role, level, track, mentorExp)
// DELETE → delete the account and all its data

async function currentUser() {
  if (!accountsEnabled) return null;
  const session = await auth();
  const u = session?.user;
  if (!u?.id || !u.email) return null;
  return { id: u.id, email: u.email, name: u.name ?? null, image: u.image ?? null };
}

export async function GET() {
  if (!accountsEnabled) return NextResponse.json({ enabled: false });
  const user = await currentUser();
  if (!user) return NextResponse.json({ enabled: true, user: null });

  // Same Google email → same account, whatever id this session carries. The name is only set the first time.
  const id = await upsertAccount(user);
  const q = sql();
  const [row] = await q`SELECT name, role, level, track, mentor_exp FROM masari_users WHERE id = ${id}`;
  const rows = await q`SELECT key, value FROM masari_user_data WHERE user_id = ${id}`;

  const profile: AccountProfile = {
    name: row?.name ?? null,
    role: row?.role ?? null,
    level: row?.level ?? null,
    track: row?.track ?? null,
    mentorExp: row?.mentor_exp ?? null,
  };
  const data = Object.fromEntries(rows.filter((r) => (DATA_KEYS as readonly string[]).includes(r.key)).map((r) => [r.key, r.value]));

  return NextResponse.json({ enabled: true, user: { email: user.email, name: user.name, image: user.image }, profile, data });
}

const clean = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) || null : null);

export async function PUT(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "غير مسجل الدخول" }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }

  const role = body.role === "mentor" ? "mentor" : "student";
  const name = clean(body.name);
  const level = clean(body.level, 4);
  const track = clean(body.track);
  const mentorExp = clean(body.mentorExp, 4);
  if (!name || (role === "student" && !level)) {
    return NextResponse.json({ error: "الاسم والمستوى الدراسي مطلوبان" }, { status: 400 });
  }

  const id = await upsertAccount(user);
  await sql()`
    UPDATE masari_users
    SET name = ${name}, role = ${role}, level = ${level}, track = ${track}, mentor_exp = ${mentorExp}, updated_at = now()
    WHERE id = ${id}`;
  return NextResponse.json({ success: true });
}

export async function DELETE() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "غير مسجل الدخول" }, { status: 401 });
  const id = await findAccountId(user.email);
  if (id) await sql()`DELETE FROM masari_users WHERE id = ${id}`;
  return NextResponse.json({ success: true });
}
