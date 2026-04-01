import { SHORT_FORM_IDEAS, PLATFORM_INFO } from "@/lib/data";

export default function IdeasPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(168,85,247,.5)", textTransform: "uppercase" }}>CONTENT IDEAS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>AI Content Ideas</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          Short-form content ideas based on trending topics in your niches. Updated daily.
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {SHORT_FORM_IDEAS.map((group, i) => (
          <button key={group.niche} style={{
            padding: "7px 14px", borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: "pointer",
            background: i === 0 ? "rgba(168,85,247,.1)" : "rgba(255,255,255,.03)",
            border: `1px solid ${i === 0 ? "rgba(168,85,247,.2)" : "rgba(255,255,255,.06)"}`,
            color: i === 0 ? "#a855f7" : "rgba(199,214,255,.5)",
          }}>
            {group.niche}
          </button>
        ))}
      </div>

      {SHORT_FORM_IDEAS.map(group => (
        <div key={group.niche} style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 12 }}>
            {group.niche}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {group.ideas.map((idea, i) => {
              const pi = PLATFORM_INFO[idea.platform];
              return (
                <div key={i} className="card" style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderLeft: `3px solid ${pi.color}`,
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
                      &ldquo;{idea.hook}&rdquo;
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <span className="badge" style={{ background: `${pi.color}15`, color: pi.color, border: `1px solid ${pi.color}25`, fontSize: 10 }}>
                        {pi.icon} {pi.name}
                      </span>
                      <span className="badge" style={{ background: "rgba(255,255,255,.03)", color: "rgba(199,214,255,.4)", border: "1px solid rgba(255,255,255,.06)", fontSize: 10 }}>
                        {idea.type}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{
                        fontSize: 18, fontWeight: 900,
                        color: idea.score > 90 ? "#10b981" : idea.score > 85 ? "#3b82f6" : "#f59e0b",
                      }}>
                        {idea.score}
                      </div>
                      <div style={{ fontSize: 8, color: "rgba(199,214,255,.3)" }}>TREND</div>
                    </div>
                    <button className="btn" style={{ padding: "8px 14px", fontSize: 11 }}>
                      ✏️ Use
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
