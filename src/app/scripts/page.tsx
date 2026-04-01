import { getWeek1Scripts } from "@/lib/content-scripts";

const TYPE_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  short: { bg: "rgba(255,255,255,.06)", color: "#fff", label: "📱 Short" },
  "long-video": { bg: "rgba(255,0,0,.08)", color: "#FF0000", label: "🎬 Long Video" },
  livestream: { bg: "rgba(168,85,247,.08)", color: "#a855f7", label: "🔴 Livestream" },
};

export default function ScriptsPage() {
  const scripts = getWeek1Scripts();
  const shorts = scripts.filter(s => s.type === "short");
  const longVids = scripts.filter(s => s.type === "long-video");
  const lives = scripts.filter(s => s.type === "livestream");

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(239,68,68,.5)", textTransform: "uppercase" }}>CONTENT SCRIPTS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Week 1 — Go Viral Plan</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          5 Shorts + 2 Long Videos + 1 Livestream. Scripts ready to shoot.
        </div>
      </div>

      {/* Summary */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <div className="card" style={{ flex: 1, textAlign: "center", borderColor: "rgba(255,255,255,.08)" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#fff" }}>{shorts.length}</div>
          <div style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>SHORTS</div>
        </div>
        <div className="card" style={{ flex: 1, textAlign: "center", borderColor: "rgba(255,0,0,.12)" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#FF0000" }}>{longVids.length}</div>
          <div style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>LONG VIDEOS</div>
        </div>
        <div className="card" style={{ flex: 1, textAlign: "center", borderColor: "rgba(168,85,247,.12)" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#a855f7" }}>{lives.length}</div>
          <div style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>LIVESTREAMS</div>
        </div>
      </div>

      {/* All Scripts */}
      {scripts.map((script, i) => {
        const tc = TYPE_COLORS[script.type];
        return (
          <div key={script.id} className="card" style={{ marginBottom: 16, padding: 0, overflow: "hidden", borderColor: `${tc.color}12` }}>
            {/* Header */}
            <div style={{
              padding: "16px 20px 12px",
              background: `linear-gradient(135deg, ${tc.color}08 0%, transparent 60%)`,
              borderBottom: `1px solid ${tc.color}12`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 6, flexWrap: "wrap" }}>
                    <span className="badge" style={{ background: tc.bg, color: tc.color, border: `1px solid ${tc.color}25` }}>
                      {tc.label}
                    </span>
                    <span className="badge" style={{ background: "rgba(255,255,255,.03)", color: "rgba(199,214,255,.5)", border: "1px solid rgba(255,255,255,.06)" }}>
                      {script.duration}
                    </span>
                    {script.platform.map(p => (
                      <span key={p} className="badge" style={{ background: "rgba(255,255,255,.03)", color: "rgba(199,214,255,.4)", border: "1px solid rgba(255,255,255,.06)", fontSize: 9 }}>
                        {p}
                      </span>
                    ))}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>{script.title}</div>
                  <div style={{ fontSize: 11, color: "rgba(199,214,255,.35)", marginTop: 4 }}>📅 {script.scheduledDay}</div>
                </div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "rgba(199,214,255,.08)" }}>#{i + 1}</div>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: "16px 20px" }}>
              {/* Hook */}
              <div style={{
                padding: "12px 16px", borderRadius: 10, marginBottom: 14,
                background: "rgba(239,68,68,.06)", border: "1px solid rgba(239,68,68,.12)",
              }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: "#ef4444", letterSpacing: ".06em", marginBottom: 4 }}>🎣 THE HOOK (first 1 second)</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#fff", fontStyle: "italic" }}>
                  &ldquo;{script.hook}&rdquo;
                </div>
              </div>

              {/* Script */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: "rgba(199,214,255,.5)", marginBottom: 6 }}>📝 SCRIPT</div>
                <div style={{
                  padding: "14px 16px", borderRadius: 10,
                  background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)",
                  fontSize: 12, color: "rgba(199,214,255,.6)", lineHeight: 1.7, whiteSpace: "pre-wrap",
                  maxHeight: 300, overflow: "auto",
                }}>
                  {script.script}
                </div>
              </div>

              {/* Tips */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: "rgba(199,214,255,.5)", marginBottom: 6 }}>💡 FILMING TIPS</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {script.tips.map((tip, j) => (
                    <div key={j} style={{
                      padding: "6px 10px", borderRadius: 6,
                      background: "rgba(251,191,36,.04)", borderLeft: "2px solid rgba(251,191,36,.3)",
                      fontSize: 11, color: "rgba(199,214,255,.5)",
                    }}>
                      {tip}
                    </div>
                  ))}
                </div>
              </div>

              {/* Thumbnail Idea */}
              {script.thumbnailIdea && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "rgba(199,214,255,.5)", marginBottom: 6 }}>🖼️ THUMBNAIL IDEA</div>
                  <div style={{
                    padding: "8px 12px", borderRadius: 8,
                    background: "rgba(168,85,247,.04)", border: "1px solid rgba(168,85,247,.1)",
                    fontSize: 11, color: "rgba(168,85,247,.6)",
                  }}>
                    {script.thumbnailIdea}
                  </div>
                </div>
              )}

              {/* Hashtags */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "rgba(199,214,255,.5)", marginBottom: 6 }}>#️⃣ HASHTAGS (copy-paste)</div>
                <div style={{
                  padding: "8px 12px", borderRadius: 8,
                  background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)",
                  fontSize: 11, color: "rgba(0,229,208,.5)", wordBreak: "break-word",
                }}>
                  {script.hashtags.join(" ")}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
