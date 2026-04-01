// Twitter/X API v2 integration
import { getDb } from "../db";

const TWITTER_API = "https://api.twitter.com/2";
const TWITTER_OAUTH = "https://twitter.com/i/oauth2";

interface TwitterKeys {
  client_id: string;
  client_secret: string;
  api_key?: string;
  api_secret?: string;
  bearer_token?: string;
}

function getKeys(): TwitterKeys | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM api_keys WHERE platform = 'twitter'").get() as any;
  if (!row) return null;
  return { client_id: row.client_id, client_secret: row.client_secret, api_key: row.api_key, api_secret: row.api_secret, bearer_token: row.bearer_token };
}

function getAccountToken(accountId: string): string | null {
  const db = getDb();
  const row = db.prepare("SELECT access_token, token_expires_at FROM accounts WHERE id = ?").get(accountId) as any;
  if (!row?.access_token) return null;
  // TODO: check expiration and refresh
  return row.access_token;
}

// OAuth 2.0 PKCE flow for user-level access
export function getTwitterAuthUrl(redirectUri: string, state: string): string | null {
  const keys = getKeys();
  if (!keys) return null;

  const params = new URLSearchParams({
    response_type: "code",
    client_id: keys.client_id,
    redirect_uri: redirectUri,
    scope: "tweet.read tweet.write users.read follows.read follows.write offline.access",
    state,
    code_challenge: "challenge", // In production, generate proper PKCE
    code_challenge_method: "plain",
  });

  return `${TWITTER_OAUTH}/authorize?${params}`;
}

export async function exchangeTwitterCode(code: string, redirectUri: string): Promise<any> {
  const keys = getKeys();
  if (!keys) throw new Error("Twitter API keys not configured");

  const res = await fetch("https://api.twitter.com/2/oauth2/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${Buffer.from(`${keys.client_id}:${keys.client_secret}`).toString("base64")}`,
    },
    body: new URLSearchParams({
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
      code_verifier: "challenge",
    }),
  });

  return res.json();
}

// Fetch user profile
export async function getTwitterProfile(accountId: string): Promise<any> {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${TWITTER_API}/users/me?user.fields=public_metrics,profile_image_url,description`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.json();
}

// Post a tweet
export async function postTweet(accountId: string, text: string, mediaIds?: string[]): Promise<any> {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const body: any = { text };
  if (mediaIds?.length) body.media = { media_ids: mediaIds };

  const res = await fetch(`${TWITTER_API}/tweets`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return res.json();
}

// Get user tweets
export async function getUserTweets(accountId: string, maxResults = 10): Promise<any> {
  const token = getAccountToken(accountId);
  const db = getDb();
  const account = db.prepare("SELECT platform_user_id FROM accounts WHERE id = ?").get(accountId) as any;
  if (!token || !account?.platform_user_id) throw new Error("Not authenticated");

  const res = await fetch(
    `${TWITTER_API}/users/${account.platform_user_id}/tweets?max_results=${maxResults}&tweet.fields=public_metrics,created_at`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.json();
}

// Get followers count
export async function getTwitterFollowers(accountId: string): Promise<number> {
  const data = await getTwitterProfile(accountId);
  return data?.data?.public_metrics?.followers_count || 0;
}
