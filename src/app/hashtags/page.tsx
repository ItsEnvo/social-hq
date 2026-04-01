import { HASHTAG_SETS } from "@/lib/data";

export default function HashtagsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>HASHTAGS</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Hashtag Manager</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          Pre-built sets by niche. One-click copy. Add your own.
        </div>
      </div>

      <button className="btn" style={{ marginBottom: 20 }}>+ Create New Set</button>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {Object.entries(HASHTAG_SETS).map(([niche, tags]) => {
          const colors: Record<string, string> = {
            Trading: "#10b981", "Music / Production": "#a855f7", Lifestyle: "#f59e0b", "Luxury / Rentals": "#3b82f6", Crypto: "#00e5ff",
          };
          const color = colors[niche] || "#3b82f6";
          return (
            <div key={niche} className="card" style={{ borderColor: `${color}12` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: color }}>{niche}</div>
                  <div style={{ fontSize: 11, color: "rgba(199,214,255,.35)" }}>{tags.length} hashtags</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="btn" style={{ padding: "6px 14px", fontSize: 11 }}>📋 Copy All</button>
                  <button className="btn" style={{ padding: "6px 14px", fontSize: 11, background: "rgba(255,255,255,.03)", borderColor: "rgba(255,255,255,.06)", color: "rgba(199,214,255,.4)" }}>✏️ Edit</button>
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {tags.map(tag => (
                  <span key={tag} style={{
                    padding: "5px 10px", borderRadius: 6,
                    background: `${color}08`, border: `1px solid ${color}15`,
                    color: `${color}cc`, fontSize: 11, fontWeight: 600, cursor: "pointer",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
