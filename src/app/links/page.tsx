"use client";

import { useState } from "react";

interface LinkItem {
  label: string;
  url: string;
  type: "invite" | "website" | "social" | "payment" | "dashboard" | "other";
}

interface BrandLinks {
  brand: string;
  emoji: string;
  color: string;
  links: LinkItem[];
}

const BRANDS: BrandLinks[] = [
  {
    brand: "ENVOTRADES / EQT Academy",
    emoji: "📊",
    color: "#00E5D0",
    links: [
      { label: "EQT Discord (Free Invite)", url: "https://discord.gg/DTXHYBswfR", type: "invite" },
      { label: "EQT Whop (Paid Signup)", url: "https://whop.com/1-on-1-mentorship-72-e51c?a=envotrades", type: "payment" },
      { label: "Twitter / X", url: "https://twitter.com/ENVOTRADESOFFICIAL", type: "social" },
      { label: "YouTube", url: "https://youtube.com/@ENVOTRADES", type: "social" },
      { label: "Instagram", url: "https://instagram.com/ENVOTRADES", type: "social" },
      { label: "TikTok", url: "https://tiktok.com/@ENVOTRADES", type: "social" },
      { label: "Facebook", url: "https://facebook.com/ENVOTRADES", type: "social" },
      { label: "LinkedIn", url: "https://linkedin.com/in/envotrades", type: "social" },
      { label: "Reddit", url: "https://reddit.com/u/ENVOTRADES", type: "social" },
    ],
  },
  {
    brand: "PhantomLabs AI",
    emoji: "👻",
    color: "#a855f7",
    links: [
      { label: "Website", url: "https://phantomlabs.onrender.com", type: "website" },
      { label: "Admin Dashboard", url: "https://phantomlabs.onrender.com/admin", type: "dashboard" },
      { label: "Client Dashboard", url: "https://phantomlabs.onrender.com/dashboard", type: "dashboard" },
      { label: "Phantom Universe", url: "https://head-admit-pros-taylor.trycloudflare.com", type: "website" },
      { label: "Twitter / X", url: "https://twitter.com/PhantomLabsAI", type: "social" },
      { label: "YouTube", url: "https://youtube.com/@PhantomLabsAI", type: "social" },
      { label: "GitHub", url: "https://github.com/ItsEnvo/PhantomPulse", type: "other" },
    ],
  },
  {
    brand: "GrowIQ Digital",
    emoji: "🌱",
    color: "#a78bfa",
    links: [
      { label: "Website", url: "https://growiq-site.vercel.app", type: "website" },
      { label: "Twitter / X", url: "https://twitter.com/GrowIQDigital", type: "social" },
      { label: "LinkedIn", url: "https://linkedin.com/company/growiq-digital", type: "social" },
      { label: "GitHub", url: "https://github.com/ItsEnvo/GrowIQ", type: "other" },
    ],
  },
  {
    brand: "AuraPex Rentals",
    emoji: "🛥️",
    color: "#f59e0b",
    links: [
      { label: "Website", url: "https://aurapex.vercel.app", type: "website" },
      { label: "Instagram", url: "https://instagram.com/AuraPexRentals", type: "social" },
    ],
  },
  {
    brand: "Mixed by Envo",
    emoji: "🎧",
    color: "#ef4444",
    links: [
      { label: "Instagram", url: "https://instagram.com/MixedbyEnvo", type: "social" },
      { label: "TikTok", url: "https://tiktok.com/@MixedbyEnvo", type: "social" },
    ],
  },
  {
    brand: "Other Projects",
    emoji: "⚡",
    color: "#3b82f6",
    links: [
      { label: "YUMMYZ", url: "https://yummyz.vercel.app", type: "website" },
      { label: "Fairline Sports", url: "https://fairline-app.vercel.app", type: "website" },
      { label: "Social HQ", url: "https://fin-diy-elementary-explanation.trycloudflare.com", type: "dashboard" },
      { label: "ENVO HQ", url: "http://localhost:3000", type: "dashboard" },
      { label: "Stripe Dashboard", url: "https://dashboard.stripe.com", type: "dashboard" },
      { label: "Vercel Dashboard", url: "https://vercel.com/itsenvos-projects", type: "dashboard" },
      { label: "Render Dashboard", url: "https://dashboard.render.com", type: "dashboard" },
      { label: "Discord Developer Portal", url: "https://discord.com/developers/applications", type: "dashboard" },
    ],
  },
];

const TYPE_ICONS: Record<string, string> = {
  invite: "🔗",
  website: "🌐",
  social: "📱",
  payment: "💳",
  dashboard: "⚙️",
  other: "📎",
};

function CopyButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      style={{
        padding: "4px 10px",
        borderRadius: 6,
        fontSize: 10,
        fontWeight: 700,
        cursor: "pointer",
        border: copied ? "1px solid rgba(16,185,129,.3)" : "1px solid rgba(255,255,255,.1)",
        background: copied ? "rgba(16,185,129,.1)" : "rgba(255,255,255,.04)",
        color: copied ? "#10b981" : "rgba(199,214,255,.5)",
        transition: "all .2s",
        whiteSpace: "nowrap",
      }}
    >
      {copied ? "✓ Copied" : "📋 Copy"}
    </button>
  );
}

export default function LinksPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", color: "rgba(59,130,246,.5)", textTransform: "uppercase" }}>LINK HUB</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#fff", marginTop: 4 }}>All Your Links</div>
        <div style={{ fontSize: 12, color: "rgba(199,214,255,.4)", marginTop: 4 }}>
          Every important URL organized by brand. Click to open, copy to clipboard.
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {BRANDS.map((brand) => (
          <div key={brand.brand} className="card" style={{ borderColor: `${brand.color}15`, padding: 0, overflow: "hidden" }}>
            {/* Brand Header */}
            <div style={{
              padding: "16px 18px 12px",
              background: `linear-gradient(135deg, ${brand.color}08 0%, transparent 60%)`,
              borderBottom: `1px solid ${brand.color}12`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 22 }}>{brand.emoji}</span>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: brand.color }}>{brand.brand}</div>
                  <div style={{ fontSize: 10, color: "rgba(199,214,255,.3)" }}>{brand.links.length} links</div>
                </div>
              </div>
            </div>

            {/* Links */}
            <div style={{ padding: "8px 10px" }}>
              {brand.links.map((link, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 10px",
                    borderRadius: 8,
                    transition: "all .15s",
                    borderBottom: i < brand.links.length - 1 ? "1px solid rgba(255,255,255,.03)" : "none",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
                    <span style={{ fontSize: 14 }}>{TYPE_ICONS[link.type]}</span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>{link.label}</div>
                      <div style={{
                        fontSize: 10, color: "rgba(199,214,255,.3)",
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                        maxWidth: 400,
                      }}>
                        {link.url}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0, marginLeft: 12 }}>
                    <CopyButton url={link.url} />
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener"
                      style={{
                        padding: "4px 10px",
                        borderRadius: 6,
                        fontSize: 10,
                        fontWeight: 700,
                        textDecoration: "none",
                        border: `1px solid ${brand.color}25`,
                        background: `${brand.color}10`,
                        color: brand.color,
                      }}
                    >
                      ↗ Open
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
