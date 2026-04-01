import { getAccounts, PLATFORM_INFO } from "@/lib/data";

export default function AccountsPage() {
  const accounts = getAccounts();
  const brands = [...new Set(accounts.map(a => a.handle))];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>ACCOUNTS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Connected Accounts</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          {accounts.length} accounts across {brands.length} brands · All connected
        </div>
      </div>

      <button className="btn" style={{ marginBottom: 20, padding: "10px 20px" }}>+ Add Account</button>

      {/* Group by brand */}
      {brands.map(brand => {
        const brandAccounts = accounts.filter(a => a.handle === brand);
        return (
          <div key={brand} style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 12 }}>
              {brandAccounts[0].displayName} <span style={{ fontSize: 11, color: "rgba(199,214,255,.35)" }}>{brand}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {brandAccounts.map(account => {
                const pi = PLATFORM_INFO[account.platform];
                return (
                  <div key={account.id} className="card" style={{ borderColor: `${pi.color}12` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: 10,
                        background: `${pi.color}15`, color: pi.color,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 18, fontWeight: 900,
                      }}>{pi.icon}</div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: pi.color }}>{pi.name}</div>
                        <div style={{ fontSize: 11, color: "rgba(199,214,255,.4)" }}>{account.handle}</div>
                      </div>
                      <span className="badge" style={{
                        marginLeft: "auto",
                        background: "rgba(16,185,129,.08)", color: "#10b981", border: "1px solid rgba(16,185,129,.15)",
                      }}>● Connected</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 10 }}>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 15, fontWeight: 800, color: "#fff" }}>
                          {account.followers >= 1000 ? `${(account.followers / 1000).toFixed(1)}K` : account.followers}
                        </div>
                        <div style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>FOLLOWERS</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 15, fontWeight: 800, color: "#fff" }}>{account.posts}</div>
                        <div style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>POSTS</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 15, fontWeight: 800, color: "#10b981" }}>{account.engagement}%</div>
                        <div style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>ENGAGE</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>Last post: {account.lastPost}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: account.growth7d > 3 ? "#10b981" : "rgba(199,214,255,.4)" }}>
                        ▲ {account.growth7d}% this week
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
