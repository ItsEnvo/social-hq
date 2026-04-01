// YouTube Data API v3 integration
import { getDb } from "../db";

const YT_API = "https://www.googleapis.com/youtube/v3";

function getKeys() {
  const db = getDb();
  const row = db.prepare("SELECT * FROM api_keys WHERE platform = 'youtube'").get() as any;
  if (!row) return null;
  return { client_id: row.client_id, client_secret: row.client_secret, api_key: row.api_key };
}

function getAccountToken(accountId: string): string | null {
  const db = getDb();
  const row = db.prepare("SELECT access_token FROM accounts WHERE id = ?").get(accountId) as any;
  return row?.access_token || null;
}

export function getYouTubeAuthUrl(redirectUri: string, state: string): string | null {
  const keys = getKeys();
  if (!keys) return null;

  const params = new URLSearchParams({
    client_id: keys.client_id,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "https://www.googleapis.com/auth/youtube https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly",
    access_type: "offline",
    state,
    prompt: "consent",
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

export async function exchangeYouTubeCode(code: string, redirectUri: string) {
  const keys = getKeys();
  if (!keys) throw new Error("YouTube API keys not configured");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: keys.client_id,
      client_secret: keys.client_secret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });

  return res.json();
}

export async function refreshYouTubeToken(refreshToken: string) {
  const keys = getKeys();
  if (!keys) throw new Error("YouTube API keys not configured");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      refresh_token: refreshToken,
      client_id: keys.client_id,
      client_secret: keys.client_secret,
      grant_type: "refresh_token",
    }),
  });

  return res.json();
}

export async function getYouTubeChannel(accountId: string) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(
    `${YT_API}/channels?part=snippet,statistics&mine=true`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.json();
}

export async function getYouTubeVideos(accountId: string, maxResults = 10) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  // First get uploads playlist
  const channelData = await getYouTubeChannel(accountId);
  const uploadsPlaylistId = channelData?.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploadsPlaylistId) return [];

  const res = await fetch(
    `${YT_API}/playlistItems?part=snippet,contentDetails&playlistId=${uploadsPlaylistId}&maxResults=${maxResults}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.json();
}

export async function getVideoAnalytics(accountId: string, videoId: string) {
  const token = getAccountToken(accountId);
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(
    `${YT_API}/videos?part=statistics,snippet&id=${videoId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.json();
}
