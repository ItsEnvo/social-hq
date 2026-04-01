import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { exchangeTwitterCode, getTwitterProfile } from "@/lib/platforms/twitter";
import { exchangeYouTubeCode, getYouTubeChannel } from "@/lib/platforms/youtube";
import { exchangeInstagramCode, getInstagramProfile } from "@/lib/platforms/instagram";
import { exchangeLinkedInCode, getLinkedInProfile } from "@/lib/platforms/linkedin";
import { exchangeRedditCode, getRedditProfile } from "@/lib/platforms/reddit";
import { exchangeTikTokCode, getTikTokProfile } from "@/lib/platforms/tiktok";
import { exchangeFacebookCode } from "@/lib/platforms/facebook";

// OAuth callback handler
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ platform: string }> }
) {
  const { platform } = await params;
  const code = req.nextUrl.searchParams.get("code");
  if (!code) return NextResponse.json({ error: "No code provided" }, { status: 400 });

  const baseUrl = req.nextUrl.origin;
  const redirectUri = `${baseUrl}/api/callback/${platform}`;
  const db = getDb();

  try {
    let tokenData: any;
    let profile: any;
    let accountId: string;
    let handle: string;
    let displayName: string;
    let platformUserId: string;
    let followers = 0;

    switch (platform) {
      case "twitter": {
        tokenData = await exchangeTwitterCode(code, redirectUri);
        // Create temp account to fetch profile
        accountId = `twitter-${Date.now()}`;
        db.prepare("INSERT OR REPLACE INTO accounts (id, platform, handle, access_token, connected) VALUES (?, 'twitter', 'pending', ?, 1)")
          .run(accountId, tokenData.access_token);
        profile = await getTwitterProfile(accountId);
        handle = `@${profile.data.username}`;
        displayName = profile.data.name;
        platformUserId = profile.data.id;
        followers = profile.data.public_metrics?.followers_count || 0;
        // Update with real info
        db.prepare("UPDATE accounts SET handle = ?, display_name = ?, platform_user_id = ?, followers = ?, refresh_token = ?, token_expires_at = ? WHERE id = ?")
          .run(handle, displayName, platformUserId, followers, tokenData.refresh_token, Date.now() + (tokenData.expires_in || 7200) * 1000, accountId);
        break;
      }
      case "youtube": {
        tokenData = await exchangeYouTubeCode(code, redirectUri);
        accountId = `youtube-${Date.now()}`;
        db.prepare("INSERT OR REPLACE INTO accounts (id, platform, handle, access_token, refresh_token, connected) VALUES (?, 'youtube', 'pending', ?, ?, 1)")
          .run(accountId, tokenData.access_token, tokenData.refresh_token);
        profile = await getYouTubeChannel(accountId);
        const channel = profile.items?.[0];
        handle = channel?.snippet?.title || "YouTube Channel";
        displayName = handle;
        platformUserId = channel?.id || "";
        followers = parseInt(channel?.statistics?.subscriberCount || "0");
        db.prepare("UPDATE accounts SET handle = ?, display_name = ?, platform_user_id = ?, followers = ? WHERE id = ?")
          .run(handle, displayName, platformUserId, followers, accountId);
        break;
      }
      case "instagram": {
        tokenData = await exchangeInstagramCode(code, redirectUri);
        accountId = `instagram-${Date.now()}`;
        db.prepare("INSERT OR REPLACE INTO accounts (id, platform, handle, access_token, connected) VALUES (?, 'instagram', 'pending', ?, 1)")
          .run(accountId, tokenData.access_token);
        profile = await getInstagramProfile(accountId);
        handle = `@${profile.username}`;
        displayName = profile.username;
        platformUserId = profile.id;
        followers = profile.followers_count || 0;
        db.prepare("UPDATE accounts SET handle = ?, display_name = ?, platform_user_id = ?, followers = ? WHERE id = ?")
          .run(handle, displayName, platformUserId, followers, accountId);
        break;
      }
      case "linkedin": {
        tokenData = await exchangeLinkedInCode(code, redirectUri);
        accountId = `linkedin-${Date.now()}`;
        db.prepare("INSERT OR REPLACE INTO accounts (id, platform, handle, access_token, connected) VALUES (?, 'linkedin', 'pending', ?, 1)")
          .run(accountId, tokenData.access_token);
        profile = await getLinkedInProfile(accountId);
        handle = `${profile.localizedFirstName} ${profile.localizedLastName}`;
        displayName = handle;
        platformUserId = profile.id;
        db.prepare("UPDATE accounts SET handle = ?, display_name = ?, platform_user_id = ? WHERE id = ?")
          .run(handle, displayName, platformUserId, accountId);
        break;
      }
      case "reddit": {
        tokenData = await exchangeRedditCode(code, redirectUri);
        accountId = `reddit-${Date.now()}`;
        db.prepare("INSERT OR REPLACE INTO accounts (id, platform, handle, access_token, refresh_token, connected) VALUES (?, 'reddit', 'pending', ?, ?, 1)")
          .run(accountId, tokenData.access_token, tokenData.refresh_token);
        profile = await getRedditProfile(accountId);
        handle = `u/${profile.name}`;
        displayName = profile.name;
        platformUserId = profile.id;
        followers = profile.subreddit?.subscribers || 0;
        db.prepare("UPDATE accounts SET handle = ?, display_name = ?, platform_user_id = ?, followers = ? WHERE id = ?")
          .run(handle, displayName, platformUserId, followers, accountId);
        break;
      }
      case "tiktok": {
        tokenData = await exchangeTikTokCode(code, redirectUri);
        accountId = `tiktok-${Date.now()}`;
        db.prepare("INSERT OR REPLACE INTO accounts (id, platform, handle, access_token, refresh_token, connected) VALUES (?, 'tiktok', 'pending', ?, ?, 1)")
          .run(accountId, tokenData.access_token, tokenData.refresh_token);
        profile = await getTikTokProfile(accountId);
        const ttUser = profile.data?.user;
        handle = `@${ttUser?.display_name || "tiktok"}`;
        displayName = ttUser?.display_name || "TikTok User";
        platformUserId = ttUser?.open_id || "";
        followers = ttUser?.follower_count || 0;
        db.prepare("UPDATE accounts SET handle = ?, display_name = ?, platform_user_id = ?, followers = ? WHERE id = ?")
          .run(handle, displayName, platformUserId, followers, accountId);
        break;
      }
      case "facebook": {
        tokenData = await exchangeFacebookCode(code, redirectUri);
        accountId = `facebook-${Date.now()}`;
        db.prepare("INSERT OR REPLACE INTO accounts (id, platform, handle, access_token, connected) VALUES (?, 'facebook', 'Connected', ?, 1)")
          .run(accountId, tokenData.access_token);
        break;
      }
      default:
        return NextResponse.json({ error: "Unknown platform" }, { status: 400 });
    }

    // Redirect back to accounts page
    return NextResponse.redirect(`${baseUrl}/accounts?connected=${platform}`);
  } catch (err: any) {
    console.error(`OAuth error for ${platform}:`, err);
    return NextResponse.redirect(`${baseUrl}/accounts?error=${encodeURIComponent(err.message || "OAuth failed")}`);
  }
}
