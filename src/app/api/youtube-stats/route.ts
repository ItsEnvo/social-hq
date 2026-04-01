import { NextResponse } from "next/server";

const YOUTUBE_CLIENT_ID = process.env.YOUTUBE_CLIENT_ID || "";
const YOUTUBE_CLIENT_SECRET = process.env.YOUTUBE_CLIENT_SECRET || "";
const YOUTUBE_REFRESH_TOKEN = process.env.YOUTUBE_REFRESH_TOKEN || "";

async function getAccessToken(): Promise<string> {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: YOUTUBE_CLIENT_ID,
      client_secret: YOUTUBE_CLIENT_SECRET,
      refresh_token: YOUTUBE_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  const data = await res.json();
  return data.access_token;
}

export async function GET() {
  try {
    if (!YOUTUBE_REFRESH_TOKEN) {
      return NextResponse.json({ error: "YouTube not configured" }, { status: 500 });
    }

    const accessToken = await getAccessToken();

    // Get channel stats
    const channelRes = await fetch(
      "https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true",
      { headers: { Authorization: `Bearer ${accessToken}` }, next: { revalidate: 300 } }
    );
    const channelData = await channelRes.json();
    const channel = channelData.items?.[0];

    if (!channel) {
      return NextResponse.json({ error: "No channel found" }, { status: 404 });
    }

    // Get recent videos
    const videosRes = await fetch(
      "https://www.googleapis.com/youtube/v3/search?part=snippet&forMine=true&type=video&order=date&maxResults=10",
      { headers: { Authorization: `Bearer ${accessToken}` }, next: { revalidate: 300 } }
    );
    const videosData = await videosRes.json();
    const videoIds = videosData.items?.map((v: { id: { videoId: string } }) => v.id.videoId).join(",") || "";

    let videoStats: Record<string, { views: string; likes: string; comments: string }> = {};
    if (videoIds) {
      const statsRes = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=statistics,snippet&id=${videoIds}`,
        { headers: { Authorization: `Bearer ${accessToken}` }, next: { revalidate: 300 } }
      );
      const statsData = await statsRes.json();
      for (const v of statsData.items || []) {
        videoStats[v.id] = {
          views: v.statistics.viewCount,
          likes: v.statistics.likeCount,
          comments: v.statistics.commentCount,
        };
      }
    }

    const recentVideos = (videosData.items || []).map((v: { id: { videoId: string }; snippet: { title: string; publishedAt: string; thumbnails: { medium: { url: string } } } }) => ({
      id: v.id.videoId,
      title: v.snippet.title,
      publishedAt: v.snippet.publishedAt,
      thumbnail: v.snippet.thumbnails?.medium?.url,
      ...videoStats[v.id.videoId],
    }));

    return NextResponse.json({
      channel: {
        name: channel.snippet.title,
        description: channel.snippet.description,
        thumbnail: channel.snippet.thumbnails?.medium?.url,
        subscribers: parseInt(channel.statistics.subscriberCount),
        totalViews: parseInt(channel.statistics.viewCount),
        videoCount: parseInt(channel.statistics.videoCount),
      },
      recentVideos,
      fetchedAt: new Date().toISOString(),
    });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
