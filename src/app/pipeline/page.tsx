import { getContentPipeline, type ContentStatus } from "@/lib/opus";
import { BRANDS } from "@/lib/muse";

const STATUS_CONFIG: Record<ContentStatus, { label: string; color: string; emoji: string }> = {
  idea: { label: "IDEA", color: "#6b7280", emoji: "💭" },
  scripted: { label: "SCRIPTED", color: "#a855f7", emoji: "📝" },
  shoot: { label: "SHOOT", color: "#f59e0b", emoji: "🎬" },
  editing: { label: "EDITING", color: "#3b82f6", emoji: "✂️" },
  clipping: { label: "CLIPPING", color: "#8b5cf6", emoji: "✂️" },
  review: { label: "REVIEW", color: "#f97316", emoji: "👁️" },
  scheduled: { label: "SCHEDULED", color: "#10b981", emoji: "📅" },
  posted: { label: "POSTED", color: "#22c55e", emoji: "✅" },
};

const TYPE_INFO: Record<string, { color: string; label: string }> = {
  "long-video": { color: "#FF0000", label: "🎬 Long Video" },
  "short": { color: "#fff", label: "📱 Short/Reel" },
  "image": { color: "#E4405F", label: "🖼️ Image" },
  "thread": { color: "#1DA1F2", label: "🧵 Thread" },
  "article": { color: "#0A66C2", label: "📄 Article" },
};

export default function PipelinePage() {
  const pipeline = getContentPipeline();
  const statuses: ContentStatus[] = ["idea", "scripted", "shoot", "editing", "clipping", "review", "scheduled", "posted"];

  // Today's summary
  const needsAction = pipeline.filter(p => ["shoot", "review"].includes(p.status));
  const museItems = pipeline.filter(p => p.assignedTo === "muse" && p.status === "review");

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>CONTENT PIPELINE</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Production Board</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          Track every piece of content from idea to posted. Muse generates 6 images daily.
        </div>
      </div>

      {/* Today's Action Items */}
      <div className="card" style={{ marginBottom: 20, borderColor: "rgba(245,158,11,.15)", borderLeft: "3px solid #f59e0b" }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: "#f59e0b", marginBottom: 10 }}>⚡ TODAY'S ACTIONS</div>
        <div style={{ display: "flex", gap: 16 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#fff" }}>{needsAction.length}</div>
            <div style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>Need attention</div>
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#f97316" }}>{museItems.length}</div>
            <div style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>Muse images to approve</div>
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#10b981" }}>{pipeline.filter(p => p.status === "scheduled").length}</div>
            <div style={{ fontSize: 10, color: "rgba(199,214,255,.35)" }}>Scheduled to post</div>
          </div>
        </div>
        {needsAction.length > 0 && (
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
            {needsAction.map(item => {
              const sc = STATUS_CONFIG[item.status];
              const brand = BRANDS.find(b => b.id === item.brand);
              return (
                <div key={item.id} style={{
                  padding: "8px 12px", borderRadius: 8,
                  background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span>{sc.emoji}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>{item.title}</span>
                    <span style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>{brand?.name}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <span className="badge" style={{ background: `${sc.color}15`, color: sc.color, border: `1px solid ${sc.color}25` }}>
                      {sc.label}
                    </span>
                    {item.dueDate && (
                      <span style={{ fontSize: 10, color: "#f59e0b" }}>{item.dueDate}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Kanban Board */}
      <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 16 }}>
        {statuses.map(status => {
          const sc = STATUS_CONFIG[status];
          const items = pipeline.filter(p => p.status === status);
          return (
            <div key={status} style={{
              minWidth: 220, maxWidth: 220, flexShrink: 0,
              background: "rgba(255,255,255,.015)", borderRadius: 12,
              border: "1px solid rgba(255,255,255,.04)",
              padding: 10,
            }}>
              {/* Column Header */}
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                marginBottom: 10, paddingBottom: 8,
                borderBottom: `2px solid ${sc.color}30`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14 }}>{sc.emoji}</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: sc.color }}>{sc.label}</span>
                </div>
                <span style={{
                  fontSize: 10, fontWeight: 800, color: "rgba(199,214,255,.3)",
                  padding: "2px 6px", borderRadius: 4, background: "rgba(255,255,255,.04)",
                }}>
                  {items.length}
                </span>
              </div>

              {/* Cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {items.map(item => {
                  const ti = TYPE_INFO[item.type];
                  const brand = BRANDS.find(b => b.id === item.brand);
                  return (
                    <div key={item.id} style={{
                      padding: "10px 12px", borderRadius: 10,
                      background: "rgba(255,255,255,.02)",
                      border: "1px solid rgba(255,255,255,.06)",
                      cursor: "pointer",
                    }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", lineHeight: 1.3, marginBottom: 6 }}>
                        {item.title}
                      </div>
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 6 }}>
                        <span style={{
                          fontSize: 9, padding: "2px 6px", borderRadius: 4,
                          background: `${ti.color}12`, color: `${ti.color}cc`,
                          border: `1px solid ${ti.color}20`,
                        }}>{ti.label}</span>
                        <span style={{
                          fontSize: 9, padding: "2px 6px", borderRadius: 4,
                          background: "rgba(168,85,247,.06)", color: "rgba(168,85,247,.6)",
                          border: "1px solid rgba(168,85,247,.12)",
                        }}>{brand?.name}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", gap: 3 }}>
                          {item.platforms.map(p => {
                            const pColors: Record<string, string> = {
                              youtube: "#FF0000", instagram: "#E4405F", tiktok: "#fff",
                              twitter: "#1DA1F2", linkedin: "#0A66C2", reddit: "#FF4500",
                            };
                            return (
                              <div key={p} style={{
                                width: 14, height: 14, borderRadius: 3,
                                background: `${pColors[p] || "#fff"}20`,
                                border: `1px solid ${pColors[p] || "#fff"}30`,
                              }} />
                            );
                          })}
                        </div>
                        {item.assignedTo && (
                          <span style={{ fontSize: 9, color: "rgba(199,214,255,.25)" }}>
                            {item.assignedTo === "muse" ? "🤖" : item.assignedTo === "opus" ? "✂️" : "👤"} {item.assignedTo}
                          </span>
                        )}
                      </div>
                      {item.dueDate && (
                        <div style={{ fontSize: 9, color: "#f59e0b", marginTop: 4 }}>📅 {item.dueDate}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* YouTube Weekly Planner */}
      <div style={{ marginTop: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 14 }}>🎬 YouTube Weekly Plan</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
            const dayItems = pipeline.filter(p =>
              p.type === "long-video" || p.type === "short"
            ).filter(p => {
              if (day === "Mon" && p.dueDate?.includes("Mar 31")) return true;
              if (day === "Wed" && p.dueDate?.includes("Apr 2")) return true;
              if (day === "Fri" && p.dueDate?.includes("Apr 4")) return true;
              if (day === "Sun" && p.dueDate?.includes("Apr 6")) return true;
              if (day === "Tue" && p.dueDate?.includes("Apr 1")) return true;
              return false;
            });
            return (
              <div key={day} style={{
                padding: 10, borderRadius: 10,
                background: i === 0 ? "rgba(59,130,246,.04)" : "rgba(255,255,255,.02)",
                border: `1px solid ${i === 0 ? "rgba(59,130,246,.15)" : "rgba(255,255,255,.06)"}`,
                minHeight: 100,
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: i === 0 ? "#3b82f6" : "rgba(199,214,255,.5)", marginBottom: 6 }}>
                  {day}
                </div>
                {dayItems.map(item => (
                  <div key={item.id} style={{
                    padding: "4px 6px", borderRadius: 4, marginBottom: 4,
                    background: item.type === "long-video" ? "rgba(255,0,0,.08)" : "rgba(255,255,255,.04)",
                    borderLeft: `2px solid ${item.type === "long-video" ? "#FF0000" : "#fff"}`,
                    fontSize: 9, color: "rgba(199,214,255,.5)",
                  }}>
                    {item.title.slice(0, 30)}...
                  </div>
                ))}
                {dayItems.length === 0 && (
                  <div style={{ fontSize: 9, color: "rgba(199,214,255,.15)", textAlign: "center", marginTop: 20 }}>—</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
