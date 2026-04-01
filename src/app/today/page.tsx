"use client";

import { useState, useEffect } from "react";

interface ScheduleItem {
  time: string;
  task: string;
  type: "wake" | "record" | "live" | "post" | "review" | "rest";
  details: string;
  done: boolean;
}

function getDaySchedule(): ScheduleItem[] {
  const day = new Date().getDay(); // 0=Sun, 1=Mon...

  // Weekday default schedule
  if (day >= 1 && day <= 5) {
    return [
      { time: "7:00 AM", task: "Wake Up + Review", type: "wake", details: "Check market preview (already posted by bot). Review economic calendar. Note key levels for US30, NAS100, Gold.", done: false },
      { time: "8:00 AM", task: "Pre-Market Prep", type: "review", details: "Open TradingView. Mark key levels on daily + 4H charts. Write down your bias for each instrument. Check what news is coming.", done: false },
      { time: "8:30 AM", task: "Batch Record Shorts", type: "record", details: "Record 2-3 Shorts while energy is fresh. Use scripts from the Scripts page. Film talking head + screen recordings. 15 min max.", done: false },
      { time: "9:15 AM", task: "Go LIVE on YouTube", type: "live", details: "Start stream 15 min before market open. Do pre-market analysis on stream. Pin Whop link in chat. Trade with commentary.", done: false },
      { time: "11:00 AM", task: "End Stream + Log Trades", type: "post", details: "Wrap up stream. Post signals + results in #trade-signals. Bot auto-tracks. Review what worked.", done: false },
      { time: "11:30 AM", task: "Post Shorts", type: "post", details: "Upload morning's Shorts to YouTube, TikTok, and Instagram Reels. Use scripts page for captions + hashtags.", done: false },
      { time: "12:00 PM", task: "Engage", type: "review", details: "Reply to comments on YouTube + TikTok for 15-20 min. Algorithm rewards early engagement. Like and reply to everything.", done: false },
      { time: "1:00 PM", task: "Edit Long-Form (if shooting day)", type: "record", details: "If you shot a long video, edit it now or queue it. Otherwise, take a break.", done: false },
      { time: "4:30 PM", task: "Review Day", type: "review", details: "Bot posts daily tracker card. Check results. Plan tomorrow's content. Any trades to journal?", done: false },
    ];
  }

  // Weekend
  return [
    { time: "Morning", task: "Record Weekly Breakdown", type: "record", details: "Record next week's market breakdown video. Cover weekly charts for US30, NAS100, Gold. Key levels + setups to watch.", done: false },
    { time: "Afternoon", task: "Batch Record Shorts", type: "record", details: "Record 3-5 Shorts for next week. Use scripts page. Get ahead on content so weekdays are lighter.", done: false },
    { time: "Evening", task: "Plan Next Week", type: "review", details: "Review this week's analytics. What performed best? Plan next week's content topics. Update pipeline.", done: false },
  ];
}

const TYPE_COLORS: Record<string, { bg: string; color: string; emoji: string }> = {
  wake: { bg: "rgba(251,191,36,.06)", color: "#fbbf24", emoji: "☀️" },
  record: { bg: "rgba(239,68,68,.06)", color: "#ef4444", emoji: "🎬" },
  live: { bg: "rgba(168,85,247,.06)", color: "#a855f7", emoji: "🔴" },
  post: { bg: "rgba(59,130,246,.06)", color: "#3b82f6", emoji: "📤" },
  review: { bg: "rgba(16,185,129,.06)", color: "#10b981", emoji: "📋" },
  rest: { bg: "rgba(255,255,255,.03)", color: "rgba(199,214,255,.4)", emoji: "😴" },
};

export default function TodayPage() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    setSchedule(getDaySchedule());
  }, []);

  const now = new Date();
  const dayName = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const completedCount = schedule.filter(s => s.done).length;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>TODAY</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>{dayName}</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          {completedCount}/{schedule.length} tasks done
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{
        height: 6, borderRadius: 3, background: "rgba(255,255,255,.06)", marginBottom: 24, overflow: "hidden",
      }}>
        <div style={{
          height: "100%", borderRadius: 3, width: schedule.length > 0 ? `${(completedCount / schedule.length) * 100}%` : "0%",
          background: "linear-gradient(90deg, #00e5d0, #3b82f6)",
          transition: "width .3s",
        }} />
      </div>

      {/* Schedule */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {schedule.map((item, i) => {
          const tc = TYPE_COLORS[item.type];
          return (
            <div
              key={i}
              onClick={() => {
                const updated = [...schedule];
                updated[i] = { ...updated[i], done: !updated[i].done };
                setSchedule(updated);
              }}
              style={{
                padding: "16px 18px",
                borderRadius: 14,
                background: item.done ? "rgba(16,185,129,.04)" : tc.bg,
                border: `1px solid ${item.done ? "rgba(16,185,129,.15)" : tc.color + "15"}`,
                borderLeft: `4px solid ${item.done ? "#10b981" : tc.color}`,
                cursor: "pointer",
                opacity: item.done ? 0.6 : 1,
                transition: "all .2s",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 6,
                    background: item.done ? "rgba(16,185,129,.15)" : `${tc.color}15`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14, flexShrink: 0, marginTop: 2,
                  }}>
                    {item.done ? "✅" : tc.emoji}
                  </div>
                  <div>
                    <div style={{
                      fontSize: 14, fontWeight: 800, color: item.done ? "#10b981" : "#fff",
                      textDecoration: item.done ? "line-through" : "none",
                    }}>
                      {item.task}
                    </div>
                    <div style={{ fontSize: 11, color: "rgba(199,214,255,.45)", marginTop: 4, lineHeight: 1.5 }}>
                      {item.details}
                    </div>
                  </div>
                </div>
                <div style={{
                  fontSize: 12, fontWeight: 700, color: tc.color,
                  whiteSpace: "nowrap", marginLeft: 12,
                  padding: "4px 10px", borderRadius: 6,
                  background: `${tc.color}10`,
                }}>
                  {item.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Links */}
      <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
        <a href="/scripts" style={{
          flex: 1, textAlign: "center", padding: "12px 16px", borderRadius: 10,
          background: "rgba(239,68,68,.06)", border: "1px solid rgba(239,68,68,.12)",
          color: "#ef4444", fontSize: 12, fontWeight: 700, textDecoration: "none",
        }}>
          📝 View Scripts
        </a>
        <a href="/pipeline" style={{
          flex: 1, textAlign: "center", padding: "12px 16px", borderRadius: 10,
          background: "rgba(59,130,246,.06)", border: "1px solid rgba(59,130,246,.12)",
          color: "#3b82f6", fontSize: 12, fontWeight: 700, textDecoration: "none",
        }}>
          🎬 Pipeline
        </a>
        <a href="/links" style={{
          flex: 1, textAlign: "center", padding: "12px 16px", borderRadius: 10,
          background: "rgba(0,229,208,.06)", border: "1px solid rgba(0,229,208,.12)",
          color: "#00e5d0", fontSize: 12, fontWeight: 700, textDecoration: "none",
        }}>
          🔗 Links
        </a>
      </div>
    </div>
  );
}
