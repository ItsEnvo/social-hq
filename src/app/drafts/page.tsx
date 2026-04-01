import { getPosts, getAccounts, PLATFORM_INFO } from "@/lib/data";

export default function DraftsPage() {
  const drafts = getPosts().filter(p => p.status === "draft");
  const accounts = getAccounts();

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>DRAFTS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Saved Drafts</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>{drafts.length} drafts waiting to be finished</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {drafts.map(draft => {
          const pi = PLATFORM_INFO[draft.platform];
          const account = accounts.find(a => a.id === draft.accountId);
          return (
            <div key={draft.id} className="card" style={{ borderLeft: `3px solid ${pi.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                    <span className="badge" style={{ background: `${pi.color}15`, color: pi.color, border: `1px solid ${pi.color}25` }}>
                      {pi.icon} {pi.name}
                    </span>
                    <span style={{ fontSize: 11, color: "rgba(199,214,255,.4)" }}>{account?.handle}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(199,214,255,.6)", lineHeight: 1.5 }}>
                    {draft.content}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, marginLeft: 16 }}>
                  <button className="btn" style={{ padding: "6px 12px", fontSize: 11 }}>✏️ Edit</button>
                  <button className="btn" style={{ padding: "6px 12px", fontSize: 11, background: "rgba(16,185,129,.1)", borderColor: "rgba(16,185,129,.2)", color: "#10b981" }}>📤 Schedule</button>
                  <button className="btn" style={{ padding: "6px 12px", fontSize: 11, background: "rgba(239,68,68,.06)", borderColor: "rgba(239,68,68,.12)", color: "#ef4444" }}>🗑️</button>
                </div>
              </div>
            </div>
          );
        })}
        {drafts.length === 0 && (
          <div className="card" style={{ textAlign: "center", padding: 40, color: "rgba(199,214,255,.3)" }}>
            No drafts yet. Start composing!
          </div>
        )}
      </div>
    </div>
  );
}
