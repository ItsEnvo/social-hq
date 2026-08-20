export type Platform = "youtube" | "instagram" | "tiktok" | "twitter" | "facebook" | "linkedin" | "telegram" | "discord" | "reddit";

export const PLATFORM_INFO: Record<Platform, { name: string; color: string; icon: string; charLimit: number }> = {
  youtube: { name: "YouTube", color: "#FF0000", icon: "▶", charLimit: 5000 },
  instagram: { name: "Instagram", color: "#E4405F", icon: "📷", charLimit: 2200 },
  tiktok: { name: "TikTok", color: "#ffffff", icon: "♪", charLimit: 4000 },
  twitter: { name: "Twitter/X", color: "#1DA1F2", icon: "𝕏", charLimit: 280 },
  facebook: { name: "Facebook", color: "#1877F2", icon: "f", charLimit: 63206 },
  linkedin: { name: "LinkedIn", color: "#0A66C2", icon: "in", charLimit: 3000 },
  telegram: { name: "Telegram", color: "#0088cc", icon: "✈", charLimit: 4096 },
  discord: { name: "Discord", color: "#5865F2", icon: "🎮", charLimit: 2000 },
  reddit: { name: "Reddit", color: "#FF4500", icon: "🔴", charLimit: 40000 },
};

export interface Account {
  id: string;
  handle: string;
  platform: Platform;
  displayName: string;
  brand: string;
  followers: number;
  following: number;
  posts: number;
  engagement: number;
  avatar: string;
  connected: boolean;
  lastPost: string;
  growth7d: number;
  status: "active" | "blocked" | "pending";
}

export interface Post {
  id: string;
  accountId: string;
  platform: Platform;
  content: string;
  media?: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  scheduledFor?: string;
  postedAt?: string;
  status: "published" | "scheduled" | "draft";
  campaign?: string;
  brand?: string;
}

export function getAccounts(): Account[] {
  return [
    // === ENVOTRADES ===
    { id: "envo-ig", handle: "@envotrades", platform: "instagram", displayName: "ENVOTRADES", brand: "ENVOTRADES", followers: 58, following: 3, posts: 65, engagement: 3.2, avatar: "📸", connected: true, lastPost: "Today", growth7d: 2, status: "active" },
    { id: "envo-fb", handle: "EQT Academy", platform: "facebook", displayName: "EQT Academy", brand: "ENVOTRADES", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "f", connected: true, lastPost: "Today", growth7d: 0, status: "blocked" },
    { id: "envo-yt", handle: "@ENVOTRADES", platform: "youtube", displayName: "ENVOTRADES", brand: "ENVOTRADES", followers: 102, following: 0, posts: 112, engagement: 2.8, avatar: "▶", connected: true, lastPost: "Recently", growth7d: 0, status: "active" },
    { id: "envo-tg", handle: "EQT Trading Network", platform: "telegram", displayName: "EQT Trading Network", brand: "ENVOTRADES", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "✈", connected: true, lastPost: "Today", growth7d: 0, status: "active" },
    { id: "envo-dc", handle: "EQT Academy", platform: "discord", displayName: "EQT Academy", brand: "ENVOTRADES", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "🎮", connected: true, lastPost: "Today", growth7d: 0, status: "active" },
    { id: "envo-rd", handle: "u/envotrades", platform: "reddit", displayName: "ENVOTRADES", brand: "ENVOTRADES", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "🔴", connected: true, lastPost: "—", growth7d: 0, status: "pending" },

    // === PHANTOMLABS ===
    { id: "phantom-ig", handle: "@phantomlabsai", platform: "instagram", displayName: "PhantomLabs AI", brand: "PhantomLabs", followers: 9, following: 0, posts: 12, engagement: 0, avatar: "📸", connected: true, lastPost: "Today", growth7d: 0, status: "active" },
    { id: "phantom-fb", handle: "PhantomLabsai", platform: "facebook", displayName: "PhantomLabsai", brand: "PhantomLabs", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "f", connected: true, lastPost: "Today", growth7d: 0, status: "blocked" },

    // === GROWIQ ===
    { id: "growiq-ig", handle: "@growiqdigital", platform: "instagram", displayName: "Grow IQ Digital", brand: "GrowIQ", followers: 4, following: 0, posts: 7, engagement: 0, avatar: "📸", connected: true, lastPost: "Today", growth7d: 0, status: "active" },
    { id: "growiq-fb", handle: "Grow IQ Digital", platform: "facebook", displayName: "Grow IQ Digital", brand: "GrowIQ", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "f", connected: true, lastPost: "Today", growth7d: 0, status: "active" },

    // === AURAPEX ===
    { id: "aurapex-ig", handle: "@aurapexrentals", platform: "instagram", displayName: "Aurapex Rentals", brand: "AuraPex", followers: 1586, following: 19, posts: 33, engagement: 4.1, avatar: "📸", connected: true, lastPost: "Today", growth7d: 5, status: "active" },
    { id: "aurapex-fb", handle: "Aurapex Rentals", platform: "facebook", displayName: "Aurapex Rentals", brand: "AuraPex", followers: 1, following: 0, posts: 0, engagement: 0, avatar: "f", connected: true, lastPost: "Today", growth7d: 0, status: "active" },

    // === BABA ===
    { id: "baba-fb", handle: "The Baba Recording Studios", platform: "facebook", displayName: "The Baba Recording Studios", brand: "Baba Studios", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "f", connected: true, lastPost: "Today", growth7d: 0, status: "active" },
  ];
}

export function getPosts(): Post[] {
  return [
    // Real posts from today's testing
    { id: "p1", accountId: "envo-ig", platform: "instagram", content: "📊 NY Session Recap — April 1st\n\nTrade 1: ❌ Stop loss hit\nTrade 2: ✅✅✅ 3 targets hit\n\nNet green. Discipline > perfection.", likes: 0, comments: 0, shares: 0, views: 0, postedAt: "Today 1:52 PM", status: "published", brand: "ENVOTRADES" },
    { id: "p2", accountId: "phantom-ig", platform: "instagram", content: "🔥 Test post from Social HQ — auto-posting is LIVE.", likes: 0, comments: 0, shares: 0, views: 0, postedAt: "Today 8:28 PM", status: "published", brand: "PhantomLabs" },
    { id: "p3", accountId: "growiq-ig", platform: "instagram", content: "🔥 Test post from Social HQ — auto-posting is LIVE.", likes: 0, comments: 0, shares: 0, views: 0, postedAt: "Today 8:28 PM", status: "published", brand: "GrowIQ" },
    { id: "p4", accountId: "aurapex-ig", platform: "instagram", content: "🔥 Test post from Social HQ — auto-posting is LIVE.", likes: 0, comments: 0, shares: 0, views: 0, postedAt: "Today 8:28 PM", status: "published", brand: "AuraPex" },
    { id: "p5", accountId: "growiq-fb", platform: "facebook", content: "🔥 Test post from Social HQ — auto-posting is LIVE.", likes: 0, comments: 0, shares: 0, views: 0, postedAt: "Today 7:58 PM", status: "published", brand: "GrowIQ" },
    { id: "p6", accountId: "aurapex-fb", platform: "facebook", content: "🔥 Test post from Social HQ — auto-posting is LIVE.", likes: 0, comments: 0, shares: 0, views: 0, postedAt: "Today 7:58 PM", status: "published", brand: "AuraPex" },
    { id: "p7", accountId: "baba-fb", platform: "facebook", content: "🔥 Test post from Social HQ — auto-posting is LIVE.", likes: 0, comments: 0, shares: 0, views: 0, postedAt: "Today 7:58 PM", status: "published", brand: "Baba Studios" },

    // Scheduled - 2x daily posting schedule
    { id: "s1", accountId: "envo-ig", platform: "instagram", content: "Morning market preview — key levels for April 2nd 📊", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 9:00 AM ET", status: "scheduled", brand: "ENVOTRADES" },
    { id: "s2", accountId: "envo-ig", platform: "instagram", content: "NY Session Recap — April 2nd results 🔥", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 3:30 PM ET", status: "scheduled", brand: "ENVOTRADES" },
    { id: "s3", accountId: "phantom-ig", platform: "instagram", content: "How AI agents are changing the game for traders 🤖", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 10:00 AM ET", status: "scheduled", brand: "PhantomLabs" },
    { id: "s4", accountId: "phantom-ig", platform: "instagram", content: "PhantomPulse dashboard update — new features dropping soon 👁️", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 4:00 PM ET", status: "scheduled", brand: "PhantomLabs" },
    { id: "s5", accountId: "growiq-ig", platform: "instagram", content: "5 things your business needs before running ads 📈", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 11:00 AM ET", status: "scheduled", brand: "GrowIQ" },
    { id: "s6", accountId: "growiq-ig", platform: "instagram", content: "Client spotlight — how we 3x'd engagement in 30 days 🚀", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 5:00 PM ET", status: "scheduled", brand: "GrowIQ" },
    { id: "s7", accountId: "aurapex-ig", platform: "instagram", content: "Weekend vibes on the water 🛥️ Book your yacht experience", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 12:00 PM ET", status: "scheduled", brand: "AuraPex" },
    { id: "s8", accountId: "aurapex-ig", platform: "instagram", content: "Miami sunset cruise — limited spots available ✨", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 6:00 PM ET", status: "scheduled", brand: "AuraPex" },
  ];
}

export const HASHTAG_SETS: Record<string, string[]> = {
  "Trading": ["#trading", "#forex", "#crypto", "#daytrading", "#stockmarket", "#technicalanalysis", "#tradingsetup", "#priceaction", "#chartpatterns", "#tradingview", "#swingtrading", "#tradinglifestyle", "#financialfreedom"],
  "AI / Tech": ["#ai", "#artificialintelligence", "#machinelearning", "#tech", "#startup", "#saas", "#fintech", "#aiagents", "#automation", "#innovation"],
  "Digital Marketing": ["#digitalmarketing", "#marketing", "#socialmedia", "#branding", "#growthhacking", "#seo", "#contentmarketing", "#agency", "#business", "#entrepreneur"],
  "Luxury / Rentals": ["#yacht", "#yachtlife", "#luxury", "#luxurylifestyle", "#boating", "#miami", "#yachtrental", "#charter", "#oceanlife", "#luxurytravel"],
  "Music / Production": ["#musicproducer", "#beatmaker", "#mixing", "#mastering", "#studiolife", "#producerlife", "#hiphop", "#trap", "#musicproduction"],
};
