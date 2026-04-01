// Opus Clip integration for auto-clipping YouTube videos into Shorts/Reels/TikToks

export interface ClipRequest {
  videoUrl: string; // YouTube URL
  outputCount: number; // How many clips to generate
  minDuration: number; // Min clip length in seconds
  maxDuration: number; // Max clip length in seconds
  addCaptions: boolean;
  captionStyle: "default" | "bold" | "minimal";
  aspectRatio: "9:16" | "1:1"; // Vertical for Shorts/Reels, Square for IG
}

export interface GeneratedClip {
  id: string;
  sourceVideoId: string;
  title: string;
  hookScore: number; // 1-100 virality score
  startTime: number; // seconds in original video
  endTime: number;
  duration: number;
  transcript: string;
  suggestedCaption: string;
  suggestedHashtags: string[];
  clipUrl?: string;
  status: "processing" | "ready" | "posted" | "rejected";
  targetPlatforms: string[];
}

// Opus Clip API (https://www.opus.pro/api)
const OPUS_API = "https://api.opus.pro/v1";

export async function submitClipJob(apiKey: string, request: ClipRequest): Promise<string> {
  const res = await fetch(`${OPUS_API}/clip`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      url: request.videoUrl,
      num_clips: request.outputCount,
      min_duration: request.minDuration,
      max_duration: request.maxDuration,
      add_captions: request.addCaptions,
      caption_style: request.captionStyle,
      aspect_ratio: request.aspectRatio,
    }),
  });

  const data = await res.json();
  return data.job_id;
}

export async function getClipResults(apiKey: string, jobId: string): Promise<GeneratedClip[]> {
  const res = await fetch(`${OPUS_API}/clip/${jobId}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });

  const data = await res.json();
  
  if (data.status !== "completed") {
    return []; // Still processing
  }

  return (data.clips || []).map((clip: any, i: number) => ({
    id: `clip-${jobId}-${i}`,
    sourceVideoId: data.source_video_id,
    title: clip.title || `Clip ${i + 1}`,
    hookScore: clip.virality_score || 50,
    startTime: clip.start_time,
    endTime: clip.end_time,
    duration: clip.end_time - clip.start_time,
    transcript: clip.transcript || "",
    suggestedCaption: clip.suggested_caption || clip.title,
    suggestedHashtags: clip.suggested_hashtags || [],
    clipUrl: clip.download_url,
    status: "ready" as const,
    targetPlatforms: ["tiktok", "youtube", "instagram"],
  }));
}

// Content pipeline statuses
export type ContentStatus = 
  | "idea"        // Just an idea
  | "scripted"    // Script/talking points written
  | "shoot"       // Ready to shoot / needs to be shot
  | "editing"     // Being edited
  | "clipping"    // Long video done, generating clips
  | "review"      // Ready for review/approval
  | "scheduled"   // Approved, scheduled to post
  | "posted";     // Live

export interface ContentPipelineItem {
  id: string;
  title: string;
  type: "long-video" | "short" | "image" | "thread" | "article";
  status: ContentStatus;
  brand: string;
  platforms: string[];
  notes: string;
  dueDate?: string;
  assignedTo?: string; // "envo" for shooting, "muse" for images, "opus" for clipping
  sourceVideoId?: string; // For clips, link to parent video
  createdAt: string;
  updatedAt: string;
}

// Sample pipeline
export function getContentPipeline(): ContentPipelineItem[] {
  return [
    // YouTube long-form
    { id: "c1", title: "Weekly Market Breakdown — April Week 1", type: "long-video", status: "idea", brand: "envotrades", platforms: ["youtube"], notes: "Cover BTC, ETH, SOL weekly charts. Key levels and setups for the week.", dueDate: "Sun Apr 6", assignedTo: "envo", createdAt: "2026-03-31T10:00:00Z", updatedAt: "2026-03-31T10:00:00Z" },
    { id: "c2", title: "How I Find Setups in 5 Minutes (My Exact Process)", type: "long-video", status: "scripted", brand: "envotrades", platforms: ["youtube"], notes: "Screen record TradingView walkthrough. Show the V2.7 indicator. 10-15 min.", dueDate: "Wed Apr 2", assignedTo: "envo", createdAt: "2026-03-30T10:00:00Z", updatedAt: "2026-03-31T10:00:00Z" },
    { id: "c3", title: "I Built an AI That Trades Crypto (PhantomLabs Demo)", type: "long-video", status: "idea", brand: "phantomlabs", platforms: ["youtube"], notes: "Screen record Phantom Universe + PhantomPulse dashboard. Show agents working. Big hook energy.", dueDate: "Fri Apr 4", assignedTo: "envo", createdAt: "2026-03-31T10:00:00Z", updatedAt: "2026-03-31T10:00:00Z" },
    
    // Shorts (to be clipped from long videos + standalone)
    { id: "c4", title: "The #1 Mistake Traders Make with Stop Losses", type: "short", status: "shoot", brand: "envotrades", platforms: ["youtube", "tiktok", "instagram"], notes: "60 second talking head. Punchy hook.", dueDate: "Mon Mar 31", assignedTo: "envo", createdAt: "2026-03-30T10:00:00Z", updatedAt: "2026-03-31T10:00:00Z" },
    { id: "c5", title: "POV: Your Setup Finally Hits After 3 Hours", type: "short", status: "idea", brand: "envotrades", platforms: ["tiktok", "instagram"], notes: "Trending audio + screen recording of a winning trade.", dueDate: "Tue Apr 1", assignedTo: "envo", createdAt: "2026-03-31T10:00:00Z", updatedAt: "2026-03-31T10:00:00Z" },
    
    // Muse-generated images (auto-queued daily)
    { id: "c6", title: "ENVOTRADES — Trading Psychology Post", type: "image", status: "review", brand: "envotrades", platforms: ["twitter", "reddit"], notes: "Auto-generated by Muse. Dark trading aesthetic.", assignedTo: "muse", createdAt: "2026-03-31T06:00:00Z", updatedAt: "2026-03-31T06:00:00Z" },
    { id: "c7", title: "ENVOTRADES — Market Structure Post", type: "image", status: "review", brand: "envotrades", platforms: ["twitter", "reddit"], notes: "Auto-generated by Muse.", assignedTo: "muse", createdAt: "2026-03-31T06:00:00Z", updatedAt: "2026-03-31T06:00:00Z" },
    { id: "c8", title: "PhantomLabs — AI Feature Teaser", type: "image", status: "review", brand: "phantomlabs", platforms: ["twitter", "reddit"], notes: "Auto-generated by Muse. Sci-fi aesthetic.", assignedTo: "muse", createdAt: "2026-03-31T06:00:00Z", updatedAt: "2026-03-31T06:00:00Z" },
    { id: "c9", title: "PhantomLabs — Crypto Intelligence Post", type: "image", status: "review", brand: "phantomlabs", platforms: ["twitter", "reddit"], notes: "Auto-generated by Muse.", assignedTo: "muse", createdAt: "2026-03-31T06:00:00Z", updatedAt: "2026-03-31T06:00:00Z" },
    { id: "c10", title: "GrowIQ — Digital Marketing Tip", type: "image", status: "review", brand: "growiq", platforms: ["twitter", "reddit"], notes: "Auto-generated by Muse. Clean agency look.", assignedTo: "muse", createdAt: "2026-03-31T06:00:00Z", updatedAt: "2026-03-31T06:00:00Z" },
    { id: "c11", title: "GrowIQ — Client Results Graphic", type: "image", status: "review", brand: "growiq", platforms: ["twitter", "reddit"], notes: "Auto-generated by Muse.", assignedTo: "muse", createdAt: "2026-03-31T06:00:00Z", updatedAt: "2026-03-31T06:00:00Z" },
    
    // LinkedIn articles
    { id: "c12", title: "How AI is Reshaping Financial Markets", type: "article", status: "scheduled", brand: "phantomlabs", platforms: ["linkedin"], notes: "Thought leadership piece. Link to PhantomLabs.", dueDate: "Tue Apr 1", assignedTo: "muse", createdAt: "2026-03-30T10:00:00Z", updatedAt: "2026-03-31T10:00:00Z" },
    { id: "c13", title: "3 Website Mistakes Costing You Clients", type: "article", status: "review", brand: "growiq", platforms: ["linkedin"], notes: "Educational content with CTA to GrowIQ.", dueDate: "Thu Apr 3", assignedTo: "muse", createdAt: "2026-03-31T10:00:00Z", updatedAt: "2026-03-31T10:00:00Z" },
  ];
}
