// Facebook Graph API integration
import { getDb } from "../db";

const FB_API = "https://graph.facebook.com/v18.0";

function getKeys() {
  const db = getDb();
  // Facebook shares keys with Instagram
  const row = db.prepare("SELECT * FROM api_keys WHERE platform IN ('facebook','instagram')").get() as any;
  if (!row) return null;
  return { client_id: row.client_id, client_secret: row.client_secret };
}

function getAccountToken(accountId: string): string | null {
  const db = getDb();
  const row = db.prepare("SELECT access_token FROM accounts WHERE id = ?").get(accountId) as any;
  return row?.access_token || null;
}

export function getFacebookAuthUrl(redirectUri: string, state: string): string | null {
  const keys = getKeys();
  if (!keys) return null;

  const params = new URLSearchParams({
    client_id: keys.client_id,
    redirect_uri: redirectUri,
    scope: "pages_manage_posts,pages_read_engagement,pages_show_list,pages_read_user_content",
    response_type: "code",
    state,
  });

  return `https://www.facebook.com/v18.0/dialog/oauth?${params}`;
}

export async function exchangeFacebookCode(code: string, redirectUri: string) {
  const keys = getKeys();
  if (!keys) throw new Error("Facebook API keys not configured");

  const res = await fetch(`${FB_API}/oauth/access_token?` + new URLSearchParams({
    client_id: keys.client_id,
    client_secret: keys.client_secret,
    redirect_uri: redirectUri,
    code,
  }));

  return res.json();
}

export async function getFacebookPages(token: string) {
  const res = await fetch(`${FB_API}/me/accounts?access_token=${token}`);
  return res.json();
}

export async function postToFacebook(accountId: string, message: string) {
  const token = getAccountToken(accountId);
  const db = getDb();
  const account = db.prepare("SELECT platform_user_id FROM accounts WHERE id = ?").get(accountId) as any;
  if (!token || !account?.platform_user_id) throw new Error("Not authenticated");

  const res = await fetch(`${FB_API}/${account.platform_user_id}/feed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, access_token: token }),
  });

  return res.json();
}

export async function getFacebookInsights(accountId: string) {
  const token = getAccountToken(accountId);
  const db = getDb();
  const account = db.prepare("SELECT platform_user_id FROM accounts WHERE id = ?").get(accountId) as any;
  if (!token || !account?.platform_user_id) throw new Error("Not authenticated");

  const res = await fetch(
    `${FB_API}/${account.platform_user_id}/insights?metric=page_impressions,page_engaged_users,page_fans&period=day&access_token=${token}`
  );

  return res.json();
}
