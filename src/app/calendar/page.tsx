import { getPosts, PLATFORM_INFO } from "@/lib/data";

export default function CalendarPage() {
  const posts = getPosts();
  const days = ["Mon 3/31", "Tue 4/1", "Wed 4/2", "Thu 4/3", "Fri 4/4", "Sat 4/5", "Sun 4/6"];

  const scheduledByDay: Record<string, typeof posts> = {
    "Mon 3/31": posts.filter(p => p.scheduledFor?.includes("Today")),
    "Tue 4/1": posts.filter(p => p.scheduledFor?.includes("Tomorrow")),
    "Sun 4/6": posts.filter(p => p.scheduledFor?.includes("Sunday")),
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>CALENDAR</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>Content Calendar</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>Week of March 31 - April 6, 2026</div>
      </div>

      <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
        <button className="btn" style={{ padding: "6px 14px", fontSize: 11 }}>◀ Prev</button>
        <button className="btn" style={{ padding: "6px 14px", fontSize: 11, background: "rgba(59,130,246,.15)" }}>Week</button>
        <button className="btn" style={{ padding: "6px 14px", fontSize: 11, background: "rgba(255,255,255,.03)", borderColor: "rgba(255,255,255,.06)", color: "rgba(199,214,255,.4)" }}>Month</button>
        <button className="btn" style={{ padding: "6px 14px", fontSize: 11 }}>Next ▶</button>
      </div>

      {/* Week Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
        {days.map(day => {
          const dayPosts = scheduledByDay[day] || [];
          const isToday = day.includes("3/31");
          return (
            <div key={day} style={{
              minHeight: 200, borderRadius: 12,
              background: isToday ? "rgba(59,130,246,.04)" : "rgba(255,255,255,.02)",
              border: `1px solid ${isToday ? "rgba(59,130,246,.15)" : "rgba(255,255,255,.06)"}`,
              padding: 10,
            }}>
              <div style={{
                fontSize: 11, fontWeight: 700, marginBottom: 8,
                color: isToday ? "#3b82f6" : "rgba(199,214,255,.5)",
              }}>
                {day} {isToday && "●"}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {dayPosts.map(post => {
                  const pi = PLATFORM_INFO[post.platform];
                  return (
                    <div key={post.id} style={{
                      padding: "6px 8px", borderRadius: 6,
                      background: `${pi.color}10`, borderLeft: `3px solid ${pi.color}`,
                    }}>
                      <div style={{ fontSize: 9, fontWeight: 700, color: pi.color }}>{pi.name}</div>
                      <div style={{ fontSize: 9, color: "rgba(199,214,255,.4)", marginTop: 2 }}>
                        {post.content.slice(0, 40)}...
                      </div>
                      <div style={{ fontSize: 8, color: "rgba(199,214,255,.25)", marginTop: 2 }}>
                        {post.scheduledFor}
                      </div>
                    </div>
                  );
                })}
                {dayPosts.length === 0 && (
                  <div style={{ fontSize: 10, color: "rgba(199,214,255,.2)", textAlign: "center", marginTop: 20 }}>
                    No posts
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Platform Legend */}
      <div style={{ display: "flex", gap: 12, marginTop: 16, justifyContent: "center" }}>
        {(Object.keys(PLATFORM_INFO) as Array<keyof typeof PLATFORM_INFO>).map(p => {
          const pi = PLATFORM_INFO[p];
          return (
            <div key={p} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: pi.color }} />
              <span style={{ fontSize: 10, color: "rgba(199,214,255,.4)" }}>{pi.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
