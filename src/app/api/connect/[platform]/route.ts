import { NextRequest, NextResponse } from "next/server";
import { getTwitterAuthUrl } from "@/lib/platforms/twitter";
import { getYouTubeAuthUrl } from "@/lib/platforms/youtube";
import { getInstagramAuthUrl } from "@/lib/platforms/instagram";
import { getLinkedInAuthUrl } from "@/lib/platforms/linkedin";
import { getRedditAuthUrl } from "@/lib/platforms/reddit";
import { getTikTokAuthUrl } from "@/lib/platforms/tiktok";
import { getFacebookAuthUrl } from "@/lib/platforms/facebook";

// Initiate OAuth flow for a platform
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ platform: string }> }
) {
  const { platform } = await params;
  const baseUrl = req.nextUrl.origin;
  const redirectUri = `${baseUrl}/api/callback/${platform}`;
  const state = crypto.randomUUID();

  const authUrlGetters: Record<string, (uri: string, state: string) => string | null> = {
    twitter: getTwitterAuthUrl,
    youtube: getYouTubeAuthUrl,
    instagram: getInstagramAuthUrl,
    linkedin: getLinkedInAuthUrl,
    reddit: getRedditAuthUrl,
    tiktok: getTikTokAuthUrl,
    facebook: getFacebookAuthUrl,
  };

  const getUrl = authUrlGetters[platform];
  if (!getUrl) return NextResponse.json({ error: "Unknown platform" }, { status: 400 });

  const authUrl = getUrl(redirectUri, state);
  if (!authUrl) return NextResponse.json({ error: `${platform} API keys not configured. POST to /api/keys first.` }, { status: 400 });

  return NextResponse.redirect(authUrl);
}
