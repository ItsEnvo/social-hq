// Auto-Clip Engine — Opus Clip API integration
// Monitors YouTube for new VODs, sends to Opus Clip, queues results for approval

export interface ClipJob {
  id: string;
  sourceVideoId: string;
  sourceTitle: string;
  sourceUrl: string;
  status: "pending" | "processing" | "ready" | "approved" | "posted" | "rejected";
  clips: Clip[];
  createdAt: string;
  completedAt?: string;
}

export interface Clip {
  id: string;
  jobId: string;
  title: string;
  duration: number; // seconds
  viralityScore: number; // 0-100
  startTime: number;
  endTime: number;
  thumbnailUrl?: string;
  downloadUrl?: string;
  captionsEnabled: boolean;
  aspectRatio: "9:16" | "1:1" | "16:9";
  status: "ready" | "approved" | "posted" | "rejected";
  platforms: string[]; // where to post
  postedTo?: string[]; // where it was posted
}

const OPUS_API_BASE = "https://api.opus.pro/v1";

export class OpusClipEngine {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  // Submit a YouTube video for AI clipping
  async submitForClipping(videoUrl: string, options?: {
    clipLengthRange?: "0-1m" | "1-3m" | "3-5m";
    aspectRatio?: "9:16" | "1:1";
    captionTemplate?: string;
  }): Promise<{ jobId: string }> {
    const res = await fetch(`${OPUS_API_BASE}/clip`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        video_url: videoUrl,
        clip_length: options?.clipLengthRange || "0-1m",
        aspect_ratio: options?.aspectRatio || "9:16",
        captions: true,
        caption_template: options?.captionTemplate || "default",
      }),
    });
    const data = await res.json();
    return { jobId: data.id || data.job_id };
  }

  // Check job status
  async getJobStatus(jobId: string): Promise<ClipJob> {
    const res = await fetch(`${OPUS_API_BASE}/clip/${jobId}`, {
      headers: { "Authorization": `Bearer ${this.apiKey}` },
    });
    return res.json();
  }

  // Get clips from a completed job
  async getClips(jobId: string): Promise<Clip[]> {
    const res = await fetch(`${OPUS_API_BASE}/clip/${jobId}/results`, {
      headers: { "Authorization": `Bearer ${this.apiKey}` },
    });
    const data = await res.json();
    return data.clips || [];
  }

  // Download a clip
  async downloadClip(clipId: string): Promise<string> {
    const res = await fetch(`${OPUS_API_BASE}/clip/download/${clipId}`, {
      headers: { "Authorization": `Bearer ${this.apiKey}` },
    });
    const data = await res.json();
    return data.download_url;
  }
}

// Pipeline: YouTube VOD → Opus Clip → Social HQ queue
export async function processNewVideo(videoId: string, videoTitle: string, apiKey: string) {
  const engine = new OpusClipEngine(apiKey);
  const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

  // Submit for clipping
  const { jobId } = await engine.submitForClipping(videoUrl, {
    clipLengthRange: "0-1m",
    aspectRatio: "9:16",
  });

  return {
    jobId,
    videoId,
    videoTitle,
    videoUrl,
    status: "processing",
    submittedAt: new Date().toISOString(),
  };
}
