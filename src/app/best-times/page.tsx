import { BEST_TIMES, PLATFORM_INFO, type Platform } from "@/lib/data";

export default function BestTimesPage() {
  const platforms: Platform[] = ["youtube", "instagram", "tiktok", "twitter", "facebook", "linkedin"];
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>BEST TIMES</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Optimal Posting Times</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          Heatmaps showing when your audience is most active. All times ET.
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {platforms.map(platform => {
          const pi = PLATFORM_INFO[platform];
          const data = BEST_TIMES[platform];
          return (
            <div key={platform} className="card" style={{ borderColor: `${pi.color}12` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 7,
                  background: `${pi.color}15`, color: pi.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 900,
                }}>{pi.icon}</div>
                <span style={{ fontSize: 14, fontWeight: 800, color: pi.color }}>{pi.name}</span>
              </div>

              {/* Heatmap */}
              <div style={{ overflowX: "auto" }}>
                {/* Hour labels */}
                <div style={{ display: "flex", gap: 2, marginBottom: 4, marginLeft: 36 }}>
                  {hours.map(h => (
                    <div key={h} style={{
                      width: 28, textAlign: "center",
                      fontSize: 8, color: "rgba(199,214,255,.25)",
                    }}>
                      {h === 0 ? "12a" : h < 12 ? `${h}a` : h === 12 ? "12p" : `${h - 12}p`}
                    </div>
                  ))}
                </div>

                {/* Rows */}
                {data.map(row => (
                  <div key={row.day} style={{ display: "flex", alignItems: "center", gap: 2, marginBottom: 2 }}>
                    <span style={{ width: 32, fontSize: 10, fontWeight: 600, color: "rgba(199,214,255,.4)", textAlign: "right", paddingRight: 4 }}>
                      {row.day}
                    </span>
                    {row.times.map((val, h) => {
                      const opacity = val / 5;
                      return (
                        <div key={h} style={{
                          width: 28, height: 20, borderRadius: 3,
                          background: val === 0 ? "rgba(255,255,255,.02)" : `${pi.color}`,
                          opacity: val === 0 ? 1 : 0.15 + opacity * 0.85,
                        }} />
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 8, justifyContent: "flex-end" }}>
                <span style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>Low</span>
                {[1, 2, 3, 4, 5].map(v => (
                  <div key={v} style={{
                    width: 14, height: 10, borderRadius: 2,
                    background: pi.color,
                    opacity: 0.15 + (v / 5) * 0.85,
                  }} />
                ))}
                <span style={{ fontSize: 9, color: "rgba(199,214,255,.3)" }}>High</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
