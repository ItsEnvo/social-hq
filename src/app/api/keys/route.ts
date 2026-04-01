import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

// Save API keys for a platform
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { platform, client_id, client_secret, api_key, api_secret, bearer_token } = body;

  if (!platform) return NextResponse.json({ error: "platform required" }, { status: 400 });

  const db = getDb();
  db.prepare(`
    INSERT INTO api_keys (platform, client_id, client_secret, api_key, api_secret, bearer_token, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(platform) DO UPDATE SET
      client_id = excluded.client_id,
      client_secret = excluded.client_secret,
      api_key = excluded.api_key,
      api_secret = excluded.api_secret,
      bearer_token = excluded.bearer_token,
      updated_at = datetime('now')
  `).run(platform, client_id || null, client_secret || null, api_key || null, api_secret || null, bearer_token || null);

  return NextResponse.json({ ok: true, platform });
}

// Get configured platforms (no secrets exposed)
export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT platform, created_at, updated_at FROM api_keys").all();
  return NextResponse.json({ platforms: rows });
}
