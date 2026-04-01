const campaigns = [
  { id: "c1", name: "Trading Content", desc: "Consistent trading education + signal content", platforms: ["twitter", "instagram", "youtube", "tiktok"], posts: 24, engagement: 5.2, startDate: "Jan 2026", status: "active", color: "#10b981" },
  { id: "c2", name: "PhantomLabs Launch", desc: "Build hype for PhantomLabs AI platform launch", platforms: ["twitter", "youtube", "linkedin"], posts: 12, engagement: 6.8, startDate: "Mar 2026", status: "active", color: "#a855f7" },
  { id: "c3", name: "Yacht Season", desc: "Spring/summer yacht rental content push", platforms: ["instagram", "tiktok", "facebook"], posts: 8, engagement: 7.1, startDate: "Mar 2026", status: "active", color: "#3b82f6" },
  { id: "c4", name: "New Single Drop", desc: "Music release promotion across all platforms", platforms: ["instagram", "tiktok", "twitter", "youtube"], posts: 0, engagement: 0, startDate: "Apr 2026", status: "planned", color: "#f59e0b" },
];

export default function CampaignsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>CAMPAIGNS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Campaign Tracker</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>Group posts by campaign and track performance.</div>
      </div>

      <button className="btn" style={{ marginBottom: 20 }}>+ New Campaign</button>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {campaigns.map(c => (
          <div key={c.id} className="card" style={{ borderLeft: `3px solid ${c.color}`, padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>{c.name}</span>
                  <span className="badge" style={{
                    background: c.status === "active" ? "rgba(16,185,129,.08)" : "rgba(245,158,11,.08)",
                    color: c.status === "active" ? "#10b981" : "#f59e0b",
                    border: `1px solid ${c.status === "active" ? "rgba(16,185,129,.15)" : "rgba(245,158,11,.15)"}`,
                  }}>
                    ● {c.status.toUpperCase()}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "rgba(199,214,255,.45)", marginTop: 4 }}>{c.desc}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                  {c.platforms.map(p => {
                    const colors: Record<string, string> = { twitter: "#1DA1F2", instagram: "#E4405F", youtube: "#FF0000", tiktok: "#fff", facebook: "#1877F2", linkedin: "#0A66C2" };
                    return (
                      <span key={p} style={{
                        padding: "2px 8px", borderRadius: 4, fontSize: 9, fontWeight: 600,
                        background: `${colors[p] || "#fff"}12`, color: `${colors[p] || "#fff"}aa`,
                        border: `1px solid ${colors[p] || "#fff"}20`,
                      }}>{p}</span>
                    );
                  })}
                </div>
              </div>
              <div style={{ display: "flex", gap: 20, textAlign: "center" }}>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: c.color }}>{c.posts}</div>
                  <div style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>POSTS</div>
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: c.engagement > 5 ? "#10b981" : "#fff" }}>{c.engagement}%</div>
                  <div style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>ENGAGE</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(199,214,255,.4)" }}>{c.startDate}</div>
                  <div style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>STARTED</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
