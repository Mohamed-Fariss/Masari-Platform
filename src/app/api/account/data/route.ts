import { NextResponse } from "next/server";
import { auth, accountsEnabled } from "@/auth";
import { sql, findAccountId, DATA_KEYS } from "@/lib/db";

const MAX_BYTES = 20_000;

// PUT { key, value } → save one piece of the user's results (value null deletes it).
export async function PUT(request: Request) {
  if (!accountsEnabled) return NextResponse.json({ error: "الحسابات غير مفعلة" }, { status: 404 });
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "غير مسجل الدخول" }, { status: 401 });
  const userId = await findAccountId(email);
  if (!userId) return NextResponse.json({ error: "الحساب غير موجود" }, { status: 404 });

  let body: { key?: unknown; value?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }

  const key = body.key;
  if (typeof key !== "string" || !(DATA_KEYS as readonly string[]).includes(key)) {
    return NextResponse.json({ error: "مفتاح غير معروف" }, { status: 400 });
  }
  const json = JSON.stringify(body.value ?? null);
  if (json.length > MAX_BYTES) return NextResponse.json({ error: "البيانات كبيرة جداً" }, { status: 413 });

  const q = sql();
  if (body.value === null || body.value === undefined) {
    await q`DELETE FROM masari_user_data WHERE user_id = ${userId} AND key = ${key}`;
  } else {
    await q`
      INSERT INTO masari_user_data (user_id, key, value, updated_at)
      VALUES (${userId}, ${key}, ${json}::jsonb, now())
      ON CONFLICT (user_id, key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`;
  }
  return NextResponse.json({ success: true });
}
