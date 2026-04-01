// Reddit API integration
import { getDb } from "../db";

const REDDIT_API = "https://oauth.reddit.com";

function getKeys() {
  const db = getDb();
  const row = db.prepare("SELECT * FROM api_keys WHERE platform = 'reddit'").get() as any;
  if (!row) return null;
  return { client_id: row.client_id, client_secret: row.client_secret };
}

function getAccountToken(accountId: string): string | null {
  const db = getDb();
  const row = db.prepare("SELECT access_token FROM accounts WHERE id = ?").get(accountId) as any;
  return row?.access_token || null;
}

export function getRedditAuthUrl(redirectUri: string, state: string): string | null {
  const keys = getKeys();
  if (!keys) return null;

  const params = new URLSearchParams({
    client_id: keys.client_id,
    response_type: "code",
    state,
    redirect_uri: redirectUri,
    duration: "permanent",
    scope: "identity submit read mysubreddits",
  });

  return `https://www.reddit.com/api/v1/authorize?${params}`;
}

export async function exchangeRedditCode(code: string, redirectUri: string) {
  const keys = getKeys();
  if (!keys) throw new Error("Reddit API keys not configured");

  const res = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keys.client_id}:${keys.client_secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
    }),
  });

  return res.json();
}

export async function getRedditProfile(accountId: string) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${REDDIT_API}/api/v1/me`, {
    headers: { Authorization: `Bearer ${token}`, "User-Agent": "SocialHQ/1.0" },
  });

  return res.json();
}

export async function postToReddit(accountId: string, subreddit: string, title: string, text?: string, url?: string) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const body: any = {
    sr: subreddit,
    title,
    kind: url ? "link" : "self",
  };
  if (text) body.text = text;
  if (url) body.url = url;

  const res = await fetch(`${REDDIT_API}/api/submit`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "SocialHQ/1.0",
    },
    body: new URLSearchParams(body),
  });

  return res.json();
}

export async function getRedditKarma(accountId: string): Promise<number> {
  const data = await getRedditProfile(accountId);
  return (data?.link_karma || 0) + (data?.comment_karma || 0);
}
