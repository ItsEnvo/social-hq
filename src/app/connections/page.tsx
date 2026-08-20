export default function ConnectionsPage() {
  const brands = [
    {
      name: "ENVOTRADES",
      color: "#3b82f6",
      accounts: [
        { platform: "Instagram", handle: "@envotrades", status: "connected", icon: "📷", color: "#E4405F", note: "Long-lived token active" },
        { platform: "Facebook", handle: "EQT Academy", status: "blocked", icon: "f", color: "#1877F2", note: "Temp spam block — clears within hours" },
        { platform: "YouTube", handle: "@ENVOTRADES", status: "connected", icon: "▶", color: "#FF0000", note: "Read-only (stats + SEO)" },
        { platform: "Telegram", handle: "EQT Trading Network", status: "connected", icon: "✈", color: "#0088cc", note: "Auto-posting active" },
        { platform: "Discord", handle: "EQT Academy", status: "connected", icon: "🎮", color: "#5865F2", note: "Auto-posting active" },
        { platform: "Reddit", handle: "u/envotrades", status: "pending", icon: "🔴", color: "#FF4500", note: "App review pending" },
        { platform: "Twitter/X", handle: "@envotrades", status: "not_connected", icon: "𝕏", color: "#1DA1F2", note: "API costs $100/mo — use Buffer free plan" },
        { platform: "TikTok", handle: "—", status: "not_connected", icon: "♪", color: "#fff", note: "App approval needed" },
        { platform: "LinkedIn", handle: "—", status: "not_connected", icon: "in", color: "#0A66C2", note: "App approval needed" },
      ]
    },
    {
      name: "PhantomLabs",
      color: "#a855f7",
      accounts: [
        { platform: "Instagram", handle: "@phantomlabsai", status: "connected", icon: "📷", color: "#E4405F", note: "Long-lived token active" },
        { platform: "Facebook", handle: "PhantomLabsai", status: "blocked", icon: "f", color: "#1877F2", note: "Needs identity verification" },
        { platform: "Twitter/X", handle: "@PhantomLabsAI", status: "not_connected", icon: "𝕏", color: "#1DA1F2", note: "API costs $100/mo" },
        { platform: "LinkedIn", handle: "—", status: "not_connected", icon: "in", color: "#0A66C2", note: "App approval needed" },
      ]
    },
    {
      name: "Grow IQ Digital",
      color: "#10b981",
      accounts: [
        { platform: "Instagram", handle: "@growiqdigital", status: "connected", icon: "📷", color: "#E4405F", note: "Long-lived token active" },
        { platform: "Facebook", handle: "Grow IQ Digital", status: "connected", icon: "f", color: "#1877F2", note: "Posting confirmed ✅" },
        { platform: "Twitter/X", handle: "—", status: "not_connected", icon: "𝕏", color: "#1DA1F2", note: "API costs $100/mo" },
        { platform: "LinkedIn", handle: "—", status: "not_connected", icon: "in", color: "#0A66C2", note: "App approval needed" },
      ]
    },
    {
      name: "AuraPex Rentals",
      color: "#f59e0b",
      accounts: [
        { platform: "Instagram", handle: "@aurapexrentals", status: "connected", icon: "📷", color: "#E4405F", note: "Long-lived token active · 1,586 followers" },
        { platform: "Facebook", handle: "Aurapex Rentals", status: "connected", icon: "f", color: "#1877F2", note: "Posting confirmed ✅" },
        { platform: "Twitter/X", handle: "—", status: "not_connected", icon: "𝕏", color: "#1DA1F2", note: "API costs $100/mo" },
        { platform: "TikTok", handle: "—", status: "not_connected", icon: "♪", color: "#fff", note: "App approval needed" },
      ]
    },
    {
      name: "Baba Studios",
      color: "#ef4444",
      accounts: [
        { platform: "Facebook", handle: "The Baba Recording Studios", status: "connected", icon: "f", color: "#1877F2", note: "Posting confirmed ✅" },
        { platform: "Instagram", handle: "—", status: "not_connected", icon: "📷", color: "#E4405F", note: "No IG account yet" },
      ]
    },
  ];

  const statusConfig: Record<string, { label: string; bg: string; text: string; glow: string }> = {
    connected: { label: "CONNECTED", bg: "rgba(16,185,129,.15)", text: "#10b981", glow: "0 0 8px rgba(16,185,129,.3)" },
    blocked: { label: "TEMP BLOCKED", bg: "rgba(245,158,11,.15)", text: "#f59e0b", glow: "0 0 8px rgba(245,158,11,.3)" },
    pending: { label: "PENDING", bg: "rgba(59,130,246,.15)", text: "#3b82f6", glow: "0 0 8px rgba(59,130,246,.3)" },
    not_connected: { label: "NOT CONNECTED", bg: "rgba(255,255,255,.05)", text: "rgba(199,214,255,.3)", glow: "none" },
  };

  const allAccounts = brands.flatMap(b => b.accounts);
  const connected = allAccounts.filter(a => a.status === "connected").length;
  const blocked = allAccounts.filter(a => a.status === "blocked").length;
  const pending = allAccounts.filter(a => a.status === "pending").length;
  const notConnected = allAccounts.filter(a => a.status === "not_connected").length;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>CONNECTIONS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>API Connections & Status</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>All platform integrations across all brands</div>
      </div>

      {/* Summary Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
        {[
          { label: "CONNECTED", value: connected, color: "#10b981" },
          { label: "TEMP BLOCKED", value: blocked, color: "#f59e0b" },
          { label: "PENDING", value: pending, color: "#3b82f6" },
          { label: "NOT CONNECTED", value: notConnected, color: "rgba(199,214,255,.3)" },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: "center", padding: 14 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: `${s.color}`, letterSpacing: ".06em", opacity: 0.7 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: s.color, marginTop: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Meta App Info */}
      <div className="card" style={{ padding: 16, marginBottom: 24, borderLeft: "3px solid #3b82f6" }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#3b82f6", marginBottom: 8 }}>🔑 META API APPS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <div style={{ fontSize: 10, color: "rgba(199,214,255,.4)" }}>Social HQ (Instagram API)</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(199,214,255,.7)", fontFamily: "monospace" }}>App ID: 1210109951007537</div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: "rgba(199,214,255,.4)" }}>Social HQ V2 (Facebook Pages API)</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(199,214,255,.7)", fontFamily: "monospace" }}>App ID: 987350040519157</div>
          </div>
        </div>
        <div style={{ fontSize: 10, color: "rgba(199,214,255,.3)", marginTop: 8 }}>Facebook token: 60-day long-lived · Instagram tokens: long-lived via developer portal</div>
      </div>

      {/* Brand Sections */}
      {brands.map((brand, bi) => (
        <div key={bi} style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: brand.color, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: brand.color, boxShadow: `0 0 8px ${brand.color}55` }}></span>
            {brand.name}
            <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(199,214,255,.3)", marginLeft: 4 }}>
              {brand.accounts.filter(a => a.status === "connected").length}/{brand.accounts.length} connected
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
            {brand.accounts.map((acc, ai) => {
              const sc = statusConfig[acc.status];
              return (
                <div key={ai} className="card" style={{ padding: 14, borderLeft: `3px solid ${acc.color}`, opacity: acc.status === "not_connected" ? 0.5 : 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{
                        width: 24, height: 24, borderRadius: 6,
                        background: `${acc.color}15`, color: acc.color,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 12, fontWeight: 900,
                      }}>{acc.icon}</span>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 800, color: "#fff" }}>{acc.platform}</div>
                        <div style={{ fontSize: 10, color: "rgba(199,214,255,.4)" }}>{acc.handle}</div>
                      </div>
                    </div>
                    <span style={{
                      fontSize: 8, fontWeight: 800, letterSpacing: ".06em",
                      padding: "3px 8px", borderRadius: 4,
                      background: sc.bg, color: sc.text,
                      boxShadow: sc.glow,
                    }}>{sc.label}</span>
                  </div>
                  <div style={{ fontSize: 10, color: "rgba(199,214,255,.35)", marginTop: 4 }}>{acc.note}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Token Expiry Warning */}
      <div className="card" style={{ padding: 16, borderLeft: "3px solid #f59e0b", marginTop: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#f59e0b", marginBottom: 4 }}>⚠️ TOKEN MAINTENANCE</div>
        <div style={{ fontSize: 11, color: "rgba(199,214,255,.5)" }}>
          Facebook user token expires in ~60 days (June 1, 2026). Instagram tokens are long-lived via developer portal.
          App Review not yet submitted — currently in test mode (limited to tester accounts only).
        </div>
      </div>
    </div>
  );
}
