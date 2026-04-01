import { getAccounts, PLATFORM_INFO, type Platform } from "@/lib/data";

export default function ComposerPage() {
  const accounts = getAccounts();
  const platforms: Platform[] = ["twitter", "instagram", "tiktok", "youtube", "facebook", "linkedin"];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>COMPOSER</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Create Post</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>Write once, customize per platform, post everywhere.</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 20 }}>
        {/* Editor */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 10 }}>✏️ Content</div>
            <div style={{
              width: "100%", minHeight: 160, padding: 14, borderRadius: 10,
              background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)",
              color: "rgba(199,214,255,.6)", fontSize: 13, lineHeight: 1.6,
            }}>
              Type your post here... Write once and it adapts to each platform.
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn" style={{ padding: "6px 12px", fontSize: 11 }}>🖼️ Media</button>
                <button className="btn" style={{ padding: "6px 12px", fontSize: 11 }}>😀 Emoji</button>
                <button className="btn" style={{ padding: "6px 12px", fontSize: 11 }}>#️⃣ Hashtags</button>
              </div>
              <span style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>0 / 280 (Twitter limit)</span>
            </div>
          </div>

          {/* AI Generator */}
          <div className="card" style={{ borderColor: "rgba(168,85,247,.12)" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#a855f7", marginBottom: 10 }}>🤖 AI Content Generator</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 10, marginBottom: 12 }}>
              <div style={{
                padding: "10px 14px", borderRadius: 8,
                background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)",
                color: "rgba(199,214,255,.4)", fontSize: 12,
              }}>
                Enter topic: &quot;SOL breakout analysis&quot;, &quot;New beat drop&quot;, &quot;Yacht weekend recap&quot;...
              </div>
              <button className="btn" style={{
                background: "rgba(168,85,247,.1)", borderColor: "rgba(168,85,247,.2)", color: "#a855f7",
                padding: "10px 20px",
              }}>
                ⚡ Generate
              </button>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["YouTube Title", "Tweet Thread", "IG Caption", "TikTok Hook", "LinkedIn Post", "Hashtags"].map(t => (
                <button key={t} style={{
                  padding: "5px 10px", borderRadius: 6, fontSize: 10, fontWeight: 600, cursor: "pointer",
                  background: "rgba(168,85,247,.06)", border: "1px solid rgba(168,85,247,.12)", color: "rgba(168,85,247,.6)",
                }}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Platform Selection + Preview */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 10 }}>📱 Post To</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {platforms.map(p => {
                const pi = PLATFORM_INFO[p];
                const accts = accounts.filter(a => a.platform === p);
                return (
                  <div key={p} style={{
                    padding: "10px 12px", borderRadius: 8,
                    background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{
                        width: 24, height: 24, borderRadius: 6,
                        background: `${pi.color}15`, color: pi.color,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 900,
                      }}>{pi.icon}</div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>{pi.name}</span>
                      <span style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>{accts.length} accounts</span>
                    </div>
                    <div style={{
                      width: 18, height: 18, borderRadius: 4,
                      background: "rgba(59,130,246,.15)", border: "1px solid rgba(59,130,246,.3)",
                    }} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Schedule */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 10 }}>⏰ Schedule</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn" style={{ flex: 1, textAlign: "center" }}>Post Now</button>
              <button className="btn" style={{
                flex: 1, textAlign: "center",
                background: "rgba(245,158,11,.1)", borderColor: "rgba(245,158,11,.2)", color: "#f59e0b",
              }}>Schedule</button>
            </div>
          </div>

          {/* Campaign */}
          <div className="card">
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 10 }}>🎯 Campaign (optional)</div>
            <div style={{
              padding: "8px 12px", borderRadius: 8,
              background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)",
              color: "rgba(199,214,255,.3)", fontSize: 12,
            }}>
              Select campaign...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
