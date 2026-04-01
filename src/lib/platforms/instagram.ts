// Instagram Graph API (via Facebook)
import { getDb } from "../db";

const IG_API = "https://graph.instagram.com/v18.0";
const FB_GRAPH = "https://graph.facebook.com/v18.0";

function getKeys() {
  const db = getDb();
  const row = db.prepare("SELECT * FROM api_keys WHERE platform = 'instagram'").get() as any;
  if (!row) return null;
  return { client_id: row.client_id, client_secret: row.client_secret };
}

function getAccountToken(accountId: string): string | null {
  const db = getDb();
  const row = db.prepare("SELECT access_token FROM accounts WHERE id = ?").get(accountId) as any;
  return row?.access_token || null;
}

// OAuth flow — uses Facebook Login
export function getInstagramAuthUrl(redirectUri: string, state: string): string | null {
  const keys = getKeys();
  if (!keys) return null;

  const params = new URLSearchParams({
    client_id: keys.client_id,
    redirect_uri: redirectUri,
    scope: "instagram_basic,instagram_content_publish,instagram_manage_comments,instagram_manage_insights,pages_show_list,pages_read_engagement",
    response_type: "code",
    state,
  });

  return `https://www.facebook.com/v18.0/dialog/oauth?${params}`;
}

export async function exchangeInstagramCode(code: string, redirectUri: string) {
  const keys = getKeys();
  if (!keys) throw new Error("Instagram API keys not configured");

  // Exchange for short-lived token
  const res = await fetch(`${FB_GRAPH}/oauth/access_token?` + new URLSearchParams({
    client_id: keys.client_id,
    client_secret: keys.client_secret,
    redirect_uri: redirectUri,
    code,
  }));

  const data = await res.json();

  // Exchange for long-lived token (60 days)
  const longRes = await fetch(`${FB_GRAPH}/oauth/access_token?` + new URLSearchParams({
    grant_type: "fb_exchange_token",
    client_id: keys.client_id,
    client_secret: keys.client_secret,
    fb_exchange_token: data.access_token,
  }));

  return longRes.json();
}

export async function getInstagramProfile(accountId: string) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(
    `${IG_API}/me?fields=id,username,media_count,followers_count,follows_count,profile_picture_url&access_token=${token}`
  );

  return res.json();
}

export async function getInstagramMedia(accountId: string, limit = 10) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(
    `${IG_API}/me/media?fields=id,caption,media_type,media_url,thumbnail_url,timestamp,like_count,comments_count&limit=${limit}&access_token=${token}`
  );

  return res.json();
}

export async function publishInstagramPost(accountId: string, imageUrl: string, caption: string) {
  const token = getAccountToken(accountId);
  const db = getDb();
  const account = db.prepare("SELECT platform_user_id FROM accounts WHERE id = ?").get(accountId) as any;
  if (!token || !account?.platform_user_id) throw new Error("Not authenticated");

  // Step 1: Create media container
  const containerRes = await fetch(`${FB_GRAPH}/${account.platform_user_id}/media`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image_url: imageUrl, caption, access_token: token }),
  });
  const container = await containerRes.json();

  // Step 2: Publish
  const publishRes = await fetch(`${FB_GRAPH}/${account.platform_user_id}/media_publish`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ creation_id: container.id, access_token: token }),
  });

  return publishRes.json();
}
