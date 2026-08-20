"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/today", label: "Today", icon: "☀️" },
  { href: "/pipeline", label: "Pipeline", icon: "🎬" },
  { href: "/accounts", label: "Accounts", icon: "👤" },
  { href: "/composer", label: "Compose", icon: "✏️" },
  { href: "/calendar", label: "Calendar", icon: "📅" },
  { href: "/analytics", label: "Analytics", icon: "📈" },
  { href: "/hashtags", label: "Hashtags", icon: "#️⃣" },
  { href: "/drafts", label: "Drafts", icon: "📝" },
  { href: "/campaigns", label: "Campaigns", icon: "🎯" },
  { href: "/competitors", label: "Competitors", icon: "👀" },
  { href: "/ideas", label: "Content Ideas", icon: "💡" },
  { href: "/best-times", label: "Best Times", icon: "⏰" },
  { href: "/scripts", label: "Scripts", icon: "🎬" },
  { href: "/links", label: "Link Hub", icon: "🔗" },
  { href: "/clips", label: "Clip Studio", icon: "✂️" },
  { href: "/connections", label: "Connections", icon: "🔌" },
];

const BOTTOM_NAV = [
  { href: "/", label: "Home", icon: "📊" },
  { href: "/today", label: "Today", icon: "☀️" },
  { href: "/pipeline", label: "Pipeline", icon: "🎬" },
  { href: "/clips", label: "Clips", icon: "✂️" },
];

export default function MobileLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar - hidden on mobile */}
      <nav className="desktop-sidebar" style={{
        width: 220, minHeight: "100vh", background: "rgba(5,8,16,.95)",
        borderRight: "1px solid rgba(255,255,255,.06)", padding: "20px 0",
        position: "fixed", top: 0, left: 0, zIndex: 100,
        display: "flex", flexDirection: "column",
      }}>
        <div style={{ padding: "0 18px 20px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
          <div style={{ fontSize: 17, fontWeight: 900 }}>
            <span style={{ color: "#3b82f6" }}>SOCIAL</span>
            <span style={{ color: "#fff" }}> HQ</span>
          </div>
          <div style={{ fontSize: 9, color: "rgba(199,214,255,.35)", fontWeight: 600, letterSpacing: ".1em", marginTop: 3 }}>
            MULTI-PLATFORM COMMAND CENTER
          </div>
        </div>
        <div style={{ flex: 1, padding: "10px 8px", display: "flex", flexDirection: "column", gap: 1, overflow: "auto" }}>
          {NAV.map(n => (
            <Link key={n.href} href={n.href} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "9px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600,
              color: pathname === n.href ? "#3b82f6" : "rgba(199,214,255,.6)",
              background: pathname === n.href ? "rgba(59,130,246,.08)" : "transparent",
              textDecoration: "none",
            }}>
              <span style={{ fontSize: 14 }}>{n.icon}</span>{n.label}
            </Link>
          ))}
        </div>
        <div style={{
          margin: "0 10px", padding: "12px",
          borderRadius: 10, background: "rgba(59,130,246,.04)", border: "1px solid rgba(59,130,246,.1)",
        }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(59,130,246,.5)", letterSpacing: ".06em" }}>ACCOUNTS</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginTop: 3 }}>5 Connected</div>
          <div style={{ fontSize: 10, color: "rgba(199,214,255,.35)", marginTop: 2 }}>YouTube · Twitter</div>
        </div>
      </nav>

      {/* Mobile Header */}
      <header className="mobile-header" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: "rgba(5,8,16,.97)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,.06)",
        padding: "12px 16px", display: "none",
        justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ fontSize: 15, fontWeight: 900 }}>
          <span style={{ color: "#3b82f6" }}>SOCIAL</span>
          <span style={{ color: "#fff" }}> HQ</span>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none", border: "none", color: "#fff",
            fontSize: 24, cursor: "pointer", padding: "4px 8px",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      {/* Mobile Slide-out Menu */}
      {menuOpen && (
        <>
          <div
            onClick={() => setMenuOpen(false)}
            style={{
              position: "fixed", inset: 0, background: "rgba(0,0,0,.6)",
              zIndex: 250, backdropFilter: "blur(4px)",
            }}
            className="mobile-only"
          />
          <div style={{
            position: "fixed", top: 0, left: 0, bottom: 0, width: "75%", maxWidth: 280,
            background: "rgba(5,8,16,.98)", zIndex: 300,
            padding: "60px 8px 20px", overflowY: "auto",
            borderRight: "1px solid rgba(255,255,255,.06)",
          }}
            className="mobile-only"
          >
            {NAV.map(n => (
              <Link key={n.href} href={n.href} onClick={() => setMenuOpen(false)} style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "12px 14px", borderRadius: 10, fontSize: 14, fontWeight: 600,
                color: pathname === n.href ? "#3b82f6" : "rgba(199,214,255,.6)",
                background: pathname === n.href ? "rgba(59,130,246,.08)" : "transparent",
                textDecoration: "none", marginBottom: 2,
              }}>
                <span style={{ fontSize: 18 }}>{n.icon}</span>{n.label}
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Main Content */}
      <main className="main-content" style={{
        flex: 1, minHeight: "100vh",
        background: "linear-gradient(180deg, #0a0f1e 0%, #111827 100%)",
      }}>
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav" style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
        background: "rgba(5,8,16,.97)", backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,.06)",
        padding: "6px 0 env(safe-area-inset-bottom, 8px)",
        display: "none", justifyContent: "space-around", alignItems: "center",
      }}>
        {BOTTOM_NAV.map(n => (
          <Link key={n.href} href={n.href} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            padding: "6px 12px", borderRadius: 12, textDecoration: "none",
            minWidth: 56,
          }}>
            <span style={{
              fontSize: 22,
              filter: pathname === n.href ? "drop-shadow(0 0 6px rgba(59,130,246,.4))" : "none",
            }}>{n.icon}</span>
            <span style={{
              fontSize: 9, fontWeight: pathname === n.href ? 700 : 500,
              color: pathname === n.href ? "#3b82f6" : "rgba(199,214,255,.35)",
              letterSpacing: ".04em",
            }}>{n.label}</span>
          </Link>
        ))}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-sidebar { display: none !important; }
          .mobile-header { display: flex !important; }
          .mobile-bottom-nav { display: flex !important; }
          .main-content { margin-left: 0 !important; padding: 70px 16px 90px 16px !important; }
        }
        @media (min-width: 769px) {
          .main-content { margin-left: 220px; padding: 28px; }
          .mobile-only { display: none !important; }
        }
      `}</style>
    </>
  );
}
