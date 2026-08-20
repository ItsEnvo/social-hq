import { getAccounts, getPosts, PLATFORM_INFO } from "@/lib/data";
import Link from "next/link";

export default function Dashboard() {
  const accounts = getAccounts();
  const posts = getPosts();
  const totalFollowers = accounts.reduce((s, a) => s + a.followers, 0);
  const published = posts.filter(p => p.status === "published");
  const scheduled = posts.filter(p => p.status === "scheduled");
  const drafts = posts.filter(p => p.status === "draft");
  const avgEngagement = (accounts.reduce((s, a) => s + a.engagement, 0) / accounts.length).toFixed(1);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>DASHBOARD</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Social Media Command Center</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>14 accounts across 8 platforms · 5 brands — LIVE DATA</div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "TOTAL FOLLOWERS", value: totalFollowers.toLocaleString(), color: "#3b82f6" },
          { label: "POSTS THIS WEEK", value: published.length.toString(), color: "#10b981" },
          { label: "AVG ENGAGEMENT", value: `${avgEngagement}%`, color: "#a855f7" },
          { label: "SCHEDULED", value: scheduled.length.toString(), color: "#f59e0b" },
          { label: "DRAFTS", value: drafts.length.toString(), color: "rgba(199,214,255,.5)" },
          { label: "CAMPAIGNS", value: "3", color: "#ef4444" },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: "center", padding: 14 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: `${s.color}88`, letterSpacing: ".06em" }}>{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: s.color, marginTop: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Recent Posts */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 12, display: "flex", justifyContent: "space-between" }}>
            <span>📱 Recent Posts</span>
            <Link href="/analytics" style={{ fontSize: 10, color: "rgba(59,130,246,.6)", textDecoration: "none" }}>View All →</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {published.slice(0, 5).map(post => {
              const pi = PLATFORM_INFO[post.platform];
              const account = accounts.find(a => a.id === post.accountId);
              return (
                <div key={post.id} className="card" style={{ padding: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                        <span style={{
                          width: 20, height: 20, borderRadius: 5,
                          background: `${pi.color}15`, color: pi.color,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 10, fontWeight: 900,
                        }}>{pi.icon}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(199,214,255,.5)" }}>{account?.handle}</span>
                        <span style={{ fontSize: 10, color: "rgba(199,214,255,.25)" }}>· {post.postedAt}</span>
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(199,214,255,.6)", lineHeight: 1.4 }}>
                        {post.content.slice(0, 100)}{post.content.length > 100 ? "..." : ""}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                    <span style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>❤️ {post.likes.toLocaleString()}</span>
                    <span style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>💬 {post.comments}</span>
                    <span style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>🔄 {post.shares}</span>
                    <span style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>👁 {post.views.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* Scheduled */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 12 }}>📅 Upcoming</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {scheduled.map(post => {
                const pi = PLATFORM_INFO[post.platform];
                const account = accounts.find(a => a.id === post.accountId);
                return (
                  <div key={post.id} className="card" style={{ padding: 12, borderLeft: `3px solid ${pi.color}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: pi.color }}>{pi.name}</span>
                          <span style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>{account?.handle}</span>
                        </div>
                        <div style={{ fontSize: 11, color: "rgba(199,214,255,.5)" }}>
                          {post.content.slice(0, 80)}...
                        </div>
                      </div>
                      <span style={{
                        fontSize: 10, fontWeight: 700, color: "#f59e0b",
                        padding: "3px 8px", borderRadius: 6,
                        background: "rgba(245,158,11,.08)", border: "1px solid rgba(245,158,11,.15)",
                        whiteSpace: "nowrap",
                      }}>
                        {post.scheduledFor}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Account Overview */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 12 }}>
              👤 Accounts by Platform
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
              {(Object.keys(PLATFORM_INFO) as Array<keyof typeof PLATFORM_INFO>).map(platform => {
                const pi = PLATFORM_INFO[platform];
                const platformAccounts = accounts.filter(a => a.platform === platform);
                const totalF = platformAccounts.reduce((s, a) => s + a.followers, 0);
                return (
                  <div key={platform} className="card" style={{ padding: 12, textAlign: "center", borderColor: `${pi.color}12` }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8, margin: "0 auto 6px",
                      background: `${pi.color}15`, color: pi.color,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 900,
                    }}>{pi.icon}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: pi.color }}>{pi.name}</div>
                    <div style={{ fontSize: 14, fontWeight: 900, color: "#fff", marginTop: 2 }}>
                      {totalF >= 1000 ? `${(totalF / 1000).toFixed(1)}K` : totalF}
                    </div>
                    <div style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>{platformAccounts.length} account{platformAccounts.length !== 1 ? "s" : ""}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <Link href="/composer" className="btn" style={{ flex: 1, textAlign: "center", textDecoration: "none", display: "block", padding: "12px 16px" }}>
              ✏️ New Post
            </Link>
            <Link href="/ideas" className="btn" style={{
              flex: 1, textAlign: "center", textDecoration: "none", display: "block", padding: "12px 16px",
              background: "rgba(168,85,247,.1)", borderColor: "rgba(168,85,247,.2)", color: "#a855f7",
            }}>
              💡 Content Ideas
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
