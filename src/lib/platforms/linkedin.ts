// LinkedIn Marketing API integration
import { getDb } from "../db";

const LI_API = "https://api.linkedin.com/v2";

function getKeys() {
  const db = getDb();
  const row = db.prepare("SELECT * FROM api_keys WHERE platform = 'linkedin'").get() as any;
  if (!row) return null;
  return { client_id: row.client_id, client_secret: row.client_secret };
}

function getAccountToken(accountId: string): string | null {
  const db = getDb();
  const row = db.prepare("SELECT access_token FROM accounts WHERE id = ?").get(accountId) as any;
  return row?.access_token || null;
}

export function getLinkedInAuthUrl(redirectUri: string, state: string): string | null {
  const keys = getKeys();
  if (!keys) return null;

  const params = new URLSearchParams({
    response_type: "code",
    client_id: keys.client_id,
    redirect_uri: redirectUri,
    scope: "openid profile email w_member_social r_basicprofile r_organization_social",
    state,
  });

  return `https://www.linkedin.com/oauth/v2/authorization?${params}`;
}

export async function exchangeLinkedInCode(code: string, redirectUri: string) {
  const keys = getKeys();
  if (!keys) throw new Error("LinkedIn API keys not configured");

  const res = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: keys.client_id,
      client_secret: keys.client_secret,
    }),
  });

  return res.json();
}

export async function getLinkedInProfile(accountId: string) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${LI_API}/me?projection=(id,localizedFirstName,localizedLastName,profilePicture(displayImage~:playableStreams))`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.json();
}

export async function postToLinkedIn(accountId: string, text: string, authorUrn: string) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${LI_API}/ugcPosts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "X-Restli-Protocol-Version": "2.0.0",
    },
    body: JSON.stringify({
      author: authorUrn,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: { text },
          shareMediaCategory: "NONE",
        },
      },
      visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
    }),
  });

  return res.json();
}
