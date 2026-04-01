import { getAccounts, getPosts, PLATFORM_INFO } from "@/lib/data";

export default function AnalyticsPage() {
  const accounts = getAccounts();
  const posts = getPosts().filter(p => p.status === "published");

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>ANALYTICS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Performance Analytics</div>
      </div>

      {/* Top Performing Posts */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 12 }}>🔥 Top Performing Posts</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {posts.sort((a, b) => b.views - a.views).slice(0, 3).map((post, i) => {
            const pi = PLATFORM_INFO[post.platform];
            const account = accounts.find(a => a.id === post.accountId);
            return (
              <div key={post.id} className="card" style={{ borderColor: `${pi.color}15` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <span style={{ fontSize: 18, fontWeight: 900, color: i === 0 ? "#fbbf24" : "rgba(199,214,255,.3)" }}>
                    {["🥇", "🥈", "🥉"][i]}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: pi.color }}>{pi.name}</span>
                  <span style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>{account?.handle}</span>
                </div>
                <div style={{ fontSize: 12, color: "rgba(199,214,255,.55)", lineHeight: 1.4, marginBottom: 10 }}>
                  {post.content.slice(0, 80)}...
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
                  {[
                    { label: "Views", value: post.views.toLocaleString(), color: "#3b82f6" },
                    { label: "Likes", value: post.likes.toLocaleString(), color: "#ef4444" },
                    { label: "Comments", value: post.comments.toString(), color: "#10b981" },
                    { label: "Shares", value: post.shares.toString(), color: "#a855f7" },
                  ].map(s => (
                    <div key={s.label} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.value}</div>
                      <div style={{ fontSize: 8, color: "rgba(199,214,255,.3)" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Account Analytics */}
      <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 12 }}>📈 Account Performance</div>
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
              {["Account", "Platform", "Followers", "Engagement", "Posts", "Growth (7d)"].map(h => (
                <th key={h} style={{ padding: "12px 14px", fontSize: 10, fontWeight: 700, color: "rgba(199,214,255,.35)", textAlign: "left", letterSpacing: ".06em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {accounts.sort((a, b) => b.followers - a.followers).map(account => {
              const pi = PLATFORM_INFO[account.platform];
              return (
                <tr key={account.id} style={{ borderBottom: "1px solid rgba(255,255,255,.03)" }}>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>{account.displayName}</div>
                    <div style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>{account.handle}</div>
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <span className="badge" style={{ background: `${pi.color}15`, color: pi.color, border: `1px solid ${pi.color}25` }}>
                      {pi.icon} {pi.name}
                    </span>
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 800, color: "#fff" }}>
                    {account.followers >= 1000 ? `${(account.followers / 1000).toFixed(1)}K` : account.followers}
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: account.engagement > 5 ? "#10b981" : "#fff" }}>
                    {account.engagement}%
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: "rgba(199,214,255,.5)" }}>{account.posts}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: account.growth7d > 5 ? "#10b981" : account.growth7d > 2 ? "#3b82f6" : "rgba(199,214,255,.4)" }}>
                      ▲ {account.growth7d}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
