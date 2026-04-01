const competitors = [
  { handle: "@warrior_trading", platform: "youtube", name: "Warrior Trading", followers: 892000, engagement: 3.1, postsPerWeek: 5, niche: "Trading", color: "#FF0000" },
  { handle: "@humbledtrader", platform: "youtube", name: "Humbled Trader", followers: 1200000, engagement: 4.2, postsPerWeek: 3, niche: "Trading", color: "#FF0000" },
  { handle: "@cryptobanter", platform: "twitter", name: "Crypto Banter", followers: 456000, engagement: 2.8, postsPerWeek: 28, niche: "Crypto", color: "#1DA1F2" },
  { handle: "@inthemoney", platform: "youtube", name: "InTheMoney", followers: 678000, engagement: 5.1, postsPerWeek: 2, niche: "Trading", color: "#FF0000" },
  { handle: "@yachtlife", platform: "instagram", name: "Yacht Life", followers: 2400000, engagement: 3.8, postsPerWeek: 7, niche: "Luxury", color: "#E4405F" },
  { handle: "@murda_beatz", platform: "instagram", name: "Murda Beatz", followers: 1800000, engagement: 6.2, postsPerWeek: 4, niche: "Music", color: "#E4405F" },
  { handle: "@investwithnickp", platform: "tiktok", name: "Nick P", followers: 345000, engagement: 8.4, postsPerWeek: 14, niche: "Trading", color: "#fff" },
  { handle: "@raydalio", platform: "linkedin", name: "Ray Dalio", followers: 3200000, engagement: 7.1, postsPerWeek: 2, niche: "Finance", color: "#0A66C2" },
];

export default function CompetitorsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>COMPETITORS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Competitor Tracker</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>Monitor competitor accounts and learn from their strategy.</div>
      </div>

      <button className="btn" style={{ marginBottom: 20 }}>+ Track Competitor</button>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
              {["Account", "Platform", "Niche", "Followers", "Engagement", "Posts/Week"].map(h => (
                <th key={h} style={{ padding: "12px 14px", fontSize: 10, fontWeight: 700, color: "rgba(199,214,255,.35)", textAlign: "left", letterSpacing: ".06em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {competitors.map(c => (
              <tr key={c.handle} style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }}>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{c.name}</div>
                  <div style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>{c.handle}</div>
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <span className="badge" style={{ background: `${c.color}15`, color: c.color, border: `1px solid ${c.color}25` }}>
                    {c.platform}
                  </span>
                </td>
                <td style={{ padding: "12px 14px", fontSize: 12, color: "rgba(199,214,255,.5)" }}>{c.niche}</td>
                <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 800, color: "#fff" }}>
                  {c.followers >= 1000000 ? `${(c.followers / 1000000).toFixed(1)}M` : `${(c.followers / 1000).toFixed(0)}K`}
                </td>
                <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: c.engagement > 5 ? "#10b981" : "#fff" }}>
                  {c.engagement}%
                </td>
                <td style={{ padding: "12px 14px", fontSize: 12, fontWeight: 700, color: c.postsPerWeek > 10 ? "#f59e0b" : "rgba(199,214,255,.5)" }}>
                  {c.postsPerWeek}/week
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
