import { getDb } from "@/lib/db";

interface ClipRow {
  id: number;
  job_id: string;
  video_id: string;
  video_title: string;
  clip_title: string;
  duration: number;
  virality_score: number;
  status: string;
  thumbnail_url: string | null;
  download_url: string | null;
  platforms: string;
  created_at: string;
}

export default function ClipsPage() {
  const db = getDb();

  // Create clips table if not exists
  db.exec(`
    CREATE TABLE IF NOT EXISTS clip_jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      job_id TEXT UNIQUE,
      video_id TEXT,
      video_title TEXT,
      status TEXT DEFAULT 'processing',
      submitted_at TEXT,
      completed_at TEXT
    );
    CREATE TABLE IF NOT EXISTS clips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      job_id TEXT,
      video_id TEXT,
      video_title TEXT,
      clip_title TEXT,
      duration INTEGER DEFAULT 0,
      virality_score INTEGER DEFAULT 0,
      start_time REAL DEFAULT 0,
      end_time REAL DEFAULT 0,
      status TEXT DEFAULT 'ready',
      thumbnail_url TEXT,
      download_url TEXT,
      aspect_ratio TEXT DEFAULT '9:16',
      platforms TEXT DEFAULT 'youtube,tiktok,instagram',
      posted_to TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const clips = db.prepare("SELECT * FROM clips ORDER BY virality_score DESC").all() as ClipRow[];
  const pendingJobs = db.prepare("SELECT * FROM clip_jobs WHERE status = 'processing'").all();

  const readyClips = clips.filter(c => c.status === "ready");
  const approvedClips = clips.filter(c => c.status === "approved");
  const postedClips = clips.filter(c => c.status === "posted");

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>
          AUTO-CLIP ENGINE
        </div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>
          Clip Studio
        </div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          AI-powered clips from your streams & videos. Powered by Opus Clip.
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        {[
          { label: "Processing", value: pendingJobs.length, color: "#f59e0b", icon: "⏳" },
          { label: "Ready for Review", value: readyClips.length, color: "#3b82f6", icon: "👁️" },
          { label: "Approved", value: approvedClips.length, color: "#10b981", icon: "✅" },
          { label: "Posted", value: postedClips.length, color: "#22c55e", icon: "🚀" },
        ].map(s => (
          <div key={s.label} style={{
            flex: "1 1 140px", padding: "16px", borderRadius: 12,
            background: "rgba(255,255,255,.02)", border: `1px solid ${s.color}20`,
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: `${s.color}80`, letterSpacing: ".06em" }}>
              {s.icon} {s.label.toUpperCase()}
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", marginTop: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Opus Clip Status */}
      <div style={{
        padding: 16, borderRadius: 12, marginBottom: 24,
        background: "rgba(168,85,247,.04)", border: "1px solid rgba(168,85,247,.15)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#a855f7" }}>🎬 Opus Clip Integration</div>
            <div style={{ fontSize: 11, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
              {process.env.OPUS_CLIP_API_KEY
                ? "✅ API Connected — clips auto-generated from new YouTube uploads"
                : "⏳ Waiting for API key — add OPUS_CLIP_API_KEY to environment"}
            </div>
          </div>
          <div style={{
            padding: "6px 12px", borderRadius: 8, fontSize: 11, fontWeight: 700,
            background: process.env.OPUS_CLIP_API_KEY ? "rgba(16,185,129,.1)" : "rgba(245,158,11,.1)",
            color: process.env.OPUS_CLIP_API_KEY ? "#10b981" : "#f59e0b",
            border: `1px solid ${process.env.OPUS_CLIP_API_KEY ? "#10b98130" : "#f59e0b30"}`,
          }}>
            {process.env.OPUS_CLIP_API_KEY ? "CONNECTED" : "SETUP NEEDED"}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div style={{
        padding: 20, borderRadius: 12, marginBottom: 24,
        background: "rgba(255,255,255,.015)", border: "1px solid rgba(255,255,255,.06)",
      }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 14 }}>⚡ Pipeline Flow</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          {[
            { step: "1", label: "You stream on YouTube", icon: "🎥" },
            { step: "→", label: "", icon: "" },
            { step: "2", label: "VOD detected automatically", icon: "🔍" },
            { step: "→", label: "", icon: "" },
            { step: "3", label: "Opus Clip AI generates clips", icon: "✂️" },
            { step: "→", label: "", icon: "" },
            { step: "4", label: "Clips appear here for approval", icon: "👁️" },
            { step: "→", label: "", icon: "" },
            { step: "5", label: "One tap → posted everywhere", icon: "🚀" },
          ].map((s, i) => (
            s.label ? (
              <div key={i} style={{
                flex: "1 1 120px", padding: 12, borderRadius: 10,
                background: "rgba(59,130,246,.04)", border: "1px solid rgba(59,130,246,.1)",
                textAlign: "center",
              }}>
                <div style={{ fontSize: 20 }}>{s.icon}</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(199,214,255,.5)", marginTop: 4 }}>
                  STEP {s.step}
                </div>
                <div style={{ fontSize: 11, color: "#fff", fontWeight: 600, marginTop: 2 }}>{s.label}</div>
              </div>
            ) : (
              <div key={i} style={{ color: "rgba(199,214,255,.2)", fontSize: 18, display: "none" }}>→</div>
            )
          ))}
        </div>
      </div>

      {/* Clips Grid */}
      {clips.length > 0 ? (
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 14 }}>🎬 Your Clips</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
            {clips.map(clip => (
              <div key={clip.id} style={{
                borderRadius: 12, overflow: "hidden",
                background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)",
              }}>
                {/* Thumbnail */}
                <div style={{
                  height: 160, background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative",
                }}>
                  {clip.thumbnail_url ? (
                    <img src={clip.thumbnail_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <span style={{ fontSize: 40, opacity: 0.3 }}>🎬</span>
                  )}
                  {/* Virality Badge */}
                  <div style={{
                    position: "absolute", top: 8, right: 8,
                    padding: "4px 8px", borderRadius: 6,
                    background: clip.virality_score >= 70 ? "rgba(16,185,129,.9)" : clip.virality_score >= 40 ? "rgba(245,158,11,.9)" : "rgba(107,114,128,.9)",
                    fontSize: 10, fontWeight: 800, color: "#fff",
                  }}>
                    🔥 {clip.virality_score}
                  </div>
                  {/* Duration */}
                  <div style={{
                    position: "absolute", bottom: 8, right: 8,
                    padding: "2px 6px", borderRadius: 4,
                    background: "rgba(0,0,0,.7)", fontSize: 10, color: "#fff", fontWeight: 600,
                  }}>
                    {Math.floor(clip.duration / 60)}:{String(clip.duration % 60).padStart(2, "0")}
                  </div>
                </div>
                {/* Info */}
                <div style={{ padding: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", lineHeight: 1.3, marginBottom: 8 }}>
                    {clip.clip_title || clip.video_title}
                  </div>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 }}>
                    {(clip.platforms || "").split(",").map(p => (
                      <span key={p} style={{
                        fontSize: 9, padding: "2px 6px", borderRadius: 4,
                        background: "rgba(59,130,246,.08)", color: "rgba(59,130,246,.6)",
                        border: "1px solid rgba(59,130,246,.15)",
                      }}>
                        {p.trim()}
                      </span>
                    ))}
                  </div>
                  <div style={{
                    padding: "6px 0", borderTop: "1px solid rgba(255,255,255,.06)",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <span style={{
                      fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4,
                      background: clip.status === "ready" ? "rgba(59,130,246,.1)" : clip.status === "approved" ? "rgba(16,185,129,.1)" : clip.status === "posted" ? "rgba(34,197,94,.1)" : "rgba(107,114,128,.1)",
                      color: clip.status === "ready" ? "#3b82f6" : clip.status === "approved" ? "#10b981" : clip.status === "posted" ? "#22c55e" : "#6b7280",
                    }}>
                      {clip.status.toUpperCase()}
                    </span>
                    <span style={{ fontSize: 9, color: "rgba(199,214,255,.25)" }}>
                      {clip.video_title}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{
          padding: 40, borderRadius: 12, textAlign: "center",
          background: "rgba(255,255,255,.015)", border: "1px solid rgba(255,255,255,.06)",
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>✂️</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>No clips yet</div>
          <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 6 }}>
            Once Opus Clip is connected, clips from your streams will appear here automatically.
          </div>
        </div>
      )}
    </div>
  );
}
