// TikTok Content Posting API integration
import { getDb } from "../db";

const TT_API = "https://open.tiktokapis.com/v2";

function getKeys() {
  const db = getDb();
  const row = db.prepare("SELECT * FROM api_keys WHERE platform = 'tiktok'").get() as any;
  if (!row) return null;
  return { client_id: row.client_id, client_secret: row.client_secret };
}

function getAccountToken(accountId: string): string | null {
  const db = getDb();
  const row = db.prepare("SELECT access_token FROM accounts WHERE id = ?").get(accountId) as any;
  return row?.access_token || null;
}

export function getTikTokAuthUrl(redirectUri: string, state: string): string | null {
  const keys = getKeys();
  if (!keys) return null;

  const params = new URLSearchParams({
    client_key: keys.client_id,
    response_type: "code",
    scope: "user.info.basic,video.list,video.publish",
    redirect_uri: redirectUri,
    state,
  });

  return `https://www.tiktok.com/v2/auth/authorize/?${params}`;
}

export async function exchangeTikTokCode(code: string, redirectUri: string) {
  const keys = getKeys();
  if (!keys) throw new Error("TikTok API keys not configured");

  const res = await fetch(`${TT_API}/oauth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: keys.client_id,
      client_secret: keys.client_secret,
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
    }),
  });

  return res.json();
}

export async function getTikTokProfile(accountId: string) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${TT_API}/user/info/?fields=open_id,union_id,avatar_url,display_name,follower_count,following_count,likes_count,video_count`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.json();
}

export async function getTikTokVideos(accountId: string, maxCount = 10) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${TT_API}/video/list/?fields=id,title,create_time,share_url,like_count,comment_count,share_count,view_count`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ max_count: maxCount }),
  });

  return res.json();
}
