export type Platform = "youtube" | "instagram" | "tiktok" | "twitter" | "facebook" | "linkedin";

export const PLATFORM_INFO: Record<Platform, { name: string; color: string; icon: string; charLimit: number }> = {
  youtube: { name: "YouTube", color: "#FF0000", icon: "▶", charLimit: 5000 },
  instagram: { name: "Instagram", color: "#E4405F", icon: "📷", charLimit: 2200 },
  tiktok: { name: "TikTok", color: "#ffffff", icon: "♪", charLimit: 4000 },
  twitter: { name: "Twitter/X", color: "#1DA1F2", icon: "𝕏", charLimit: 280 },
  facebook: { name: "Facebook", color: "#1877F2", icon: "f", charLimit: 63206 },
  linkedin: { name: "LinkedIn", color: "#0A66C2", icon: "in", charLimit: 3000 },
};

export interface Account {
  id: string;
  handle: string;
  platform: Platform;
  displayName: string;
  followers: number;
  following: number;
  posts: number;
  engagement: number;
  avatar: string;
  connected: boolean;
  lastPost: string;
  growth7d: number;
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
}

export function getAccounts(): Account[] {
  return [
    // REAL DATA — YouTube verified via API
    { id: "a1", handle: "@ENVOTRADES", platform: "youtube", displayName: "ENVOTRADES", followers: 102, following: 0, posts: 112, engagement: 2.8, avatar: "🎬", connected: true, lastPost: "recently", growth7d: 0 },
    // Other platforms — update with real numbers as we connect APIs
    { id: "a2", handle: "@ENVOTRADES", platform: "instagram", displayName: "ENVOTRADES", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "📸", connected: false, lastPost: "—", growth7d: 0 },
    { id: "a3", handle: "@ENVOTRADES", platform: "tiktok", displayName: "ENVOTRADES", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "🎵", connected: false, lastPost: "—", growth7d: 0 },
    { id: "a4", handle: "@envotrades", platform: "twitter", displayName: "ENVOTRADES", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "💬", connected: true, lastPost: "—", growth7d: 0 },
    { id: "a5", handle: "@PhantomLabsAI", platform: "twitter", displayName: "PhantomLabs AI", followers: 0, following: 0, posts: 0, engagement: 0, avatar: "🤖", connected: false, lastPost: "—", growth7d: 0 },
  ];
}

export function getPosts(): Post[] {
  return [
    { id: "p1", accountId: "a4", platform: "twitter", content: "Market structure shift happening on SOL. Breakout above $190 confirms bullish. Eyes on the 4H close. 📊🔥", likes: 234, comments: 45, shares: 89, views: 12400, postedAt: "30m ago", status: "published" },
    { id: "p2", accountId: "a2", platform: "instagram", content: "New setup dropping tonight. The market rewards patience, not panic. 💎🙌", likes: 567, comments: 78, shares: 34, views: 8900, postedAt: "5h ago", status: "published", campaign: "Trading Content" },
    { id: "p3", accountId: "a1", platform: "youtube", content: "LIVE: Breaking down the weekly chart — where is BTC headed next?", likes: 1200, comments: 234, shares: 156, views: 45000, postedAt: "2h ago", status: "published" },
    { id: "p4", accountId: "a3", platform: "tiktok", content: "POV: You followed the setup I posted yesterday 📈💰 #trading #crypto #forex", likes: 4500, comments: 320, shares: 890, views: 120000, postedAt: "1d ago", status: "published" },
    { id: "p5", accountId: "a7", platform: "twitter", content: "PhantomLabs AI just detected a whale accumulation pattern on $JUP. Our agents are tracking. 👁️🤖", likes: 89, comments: 23, shares: 45, views: 3400, postedAt: "4h ago", status: "published", campaign: "PhantomLabs Launch" },
    { id: "p6", accountId: "a9", platform: "instagram", content: "Weekend on the water hits different. 60ft Sunseeker Predator available this weekend 🛥️✨ DM for booking.", likes: 890, comments: 56, shares: 23, views: 14500, postedAt: "1d ago", status: "published", campaign: "Yacht Season" },
    // Scheduled
    { id: "p7", accountId: "a4", platform: "twitter", content: "Thread 🧵: 5 chart patterns that changed my trading forever...", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Today 3:00 PM", status: "scheduled", campaign: "Trading Content" },
    { id: "p8", accountId: "a2", platform: "instagram", content: "The compound effect of consistency. 1 year of trading discipline. Results inside ➡️", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Today 6:00 PM", status: "scheduled" },
    { id: "p9", accountId: "a3", platform: "tiktok", content: "Replying to @user — here's how I find setups in 60 seconds", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Tomorrow 12:00 PM", status: "scheduled" },
    { id: "p10", accountId: "a1", platform: "youtube", content: "Weekly Market Breakdown — April Week 1 (Full Analysis)", likes: 0, comments: 0, shares: 0, views: 0, scheduledFor: "Sunday 9:00 AM", status: "scheduled" },
    // Drafts
    { id: "p11", accountId: "a6", platform: "linkedin", content: "How AI is reshaping the way we approach financial markets. A thread on what I've built with PhantomLabs...", likes: 0, comments: 0, shares: 0, views: 0, status: "draft" },
    { id: "p12", accountId: "a10", platform: "instagram", content: "New mix dropping this Friday. Produced, mixed, and mastered in-house. 🎧🔥", likes: 0, comments: 0, shares: 0, views: 0, status: "draft" },
  ];
}

export const HASHTAG_SETS: Record<string, string[]> = {
  "Trading": ["#trading", "#forex", "#crypto", "#daytrading", "#stockmarket", "#technicalanalysis", "#tradingsetup", "#priceaction", "#chartpatterns", "#tradingview", "#swingtrading", "#pips", "#tradinglifestyle", "#financialfreedom", "#investsmart"],
  "Music / Production": ["#musicproducer", "#beatmaker", "#mixing", "#mastering", "#studiolife", "#producerlife", "#hiphop", "#trap", "#beats", "#musicproduction", "#sounddesign", "#protools", "#logicpro", "#flstudio", "#newmusic"],
  "Lifestyle": ["#lifestyle", "#motivation", "#grind", "#hustle", "#entrepreneur", "#mindset", "#success", "#luxurylife", "#goals", "#discipline", "#growth", "#selfimprovement", "#wealth", "#abundance", "#dailymotivation"],
  "Luxury / Rentals": ["#yacht", "#yachtlife", "#luxury", "#luxurylifestyle", "#boating", "#miami", "#yachtrental", "#charter", "#oceanlife", "#luxurytravel", "#superyacht", "#boatlife", "#yachtparty", "#luxuryboats", "#waterfun"],
  "Crypto": ["#crypto", "#bitcoin", "#ethereum", "#solana", "#defi", "#nft", "#web3", "#blockchain", "#altcoins", "#cryptotrading", "#hodl", "#btc", "#eth", "#sol", "#cryptonews"],
};

export const BEST_TIMES: Record<Platform, { day: string; times: number[] }[]> = {
  youtube: [
    { day: "Mon", times: [0,0,0,0,0,0,0,0,1,2,2,3,3,4,4,5,5,4,3,3,2,2,1,0] },
    { day: "Tue", times: [0,0,0,0,0,0,0,0,1,2,3,3,4,4,5,5,5,4,3,3,2,1,1,0] },
    { day: "Wed", times: [0,0,0,0,0,0,0,0,1,2,3,3,3,4,4,5,5,4,4,3,2,1,1,0] },
    { day: "Thu", times: [0,0,0,0,0,0,0,0,1,2,3,4,4,5,5,5,5,4,3,3,2,1,1,0] },
    { day: "Fri", times: [0,0,0,0,0,0,0,0,1,2,2,3,3,3,4,5,5,5,4,3,2,1,1,0] },
    { day: "Sat", times: [0,0,0,0,0,0,0,0,0,1,2,3,4,4,4,5,5,4,3,3,2,2,1,0] },
    { day: "Sun", times: [0,0,0,0,0,0,0,0,0,2,3,4,4,4,4,4,4,3,3,2,2,1,1,0] },
  ],
  instagram: [
    { day: "Mon", times: [0,0,0,0,0,0,0,1,2,3,3,4,5,4,3,3,3,4,5,4,3,2,1,0] },
    { day: "Tue", times: [0,0,0,0,0,0,0,1,2,3,4,5,5,4,3,3,3,4,5,4,3,2,1,0] },
    { day: "Wed", times: [0,0,0,0,0,0,0,1,2,3,4,5,5,5,4,3,3,4,4,3,3,2,1,0] },
    { day: "Thu", times: [0,0,0,0,0,0,0,1,2,3,4,5,5,4,4,3,3,4,5,4,3,2,1,0] },
    { day: "Fri", times: [0,0,0,0,0,0,0,1,2,3,3,4,5,4,3,3,3,4,5,5,4,3,1,0] },
    { day: "Sat", times: [0,0,0,0,0,0,0,0,1,2,3,4,5,5,4,4,3,3,4,4,3,2,1,0] },
    { day: "Sun", times: [0,0,0,0,0,0,0,0,1,2,3,4,4,4,3,3,3,4,5,5,4,3,1,0] },
  ],
  tiktok: [
    { day: "Mon", times: [0,0,0,0,0,0,1,2,3,4,3,3,4,4,3,3,3,4,5,5,4,3,2,1] },
    { day: "Tue", times: [0,0,0,0,0,0,1,2,3,4,3,3,3,4,3,3,3,4,5,5,5,4,2,1] },
    { day: "Wed", times: [0,0,0,0,0,0,1,2,3,3,3,3,4,4,3,3,3,4,5,5,4,3,2,1] },
    { day: "Thu", times: [0,0,0,0,0,0,1,2,3,4,4,3,4,4,4,3,3,4,5,5,5,4,2,1] },
    { day: "Fri", times: [0,0,0,0,0,0,1,2,3,3,3,3,4,4,3,3,3,4,5,5,5,5,3,1] },
    { day: "Sat", times: [0,0,0,0,0,0,0,1,2,3,4,4,5,5,4,4,3,4,5,5,5,4,3,1] },
    { day: "Sun", times: [0,0,0,0,0,0,0,1,2,3,4,5,5,5,4,4,3,4,5,5,4,3,2,1] },
  ],
  twitter: [
    { day: "Mon", times: [0,0,0,0,0,0,0,1,3,4,4,3,3,4,4,3,3,4,4,3,2,2,1,0] },
    { day: "Tue", times: [0,0,0,0,0,0,0,1,3,5,5,4,3,4,4,3,3,4,4,3,2,1,1,0] },
    { day: "Wed", times: [0,0,0,0,0,0,0,1,3,5,5,4,4,4,4,3,3,4,4,3,2,1,1,0] },
    { day: "Thu", times: [0,0,0,0,0,0,0,1,3,5,5,4,3,4,4,3,3,4,5,4,2,1,1,0] },
    { day: "Fri", times: [0,0,0,0,0,0,0,1,3,4,4,3,3,3,3,3,3,4,4,3,2,1,1,0] },
    { day: "Sat", times: [0,0,0,0,0,0,0,0,1,2,3,3,3,3,3,3,3,3,3,3,2,1,1,0] },
    { day: "Sun", times: [0,0,0,0,0,0,0,0,1,2,3,3,3,3,3,3,3,3,4,3,2,1,1,0] },
  ],
  facebook: [
    { day: "Mon", times: [0,0,0,0,0,0,0,1,2,3,3,3,4,4,3,3,3,3,4,4,3,2,1,0] },
    { day: "Tue", times: [0,0,0,0,0,0,0,1,2,3,4,4,4,4,3,3,3,3,4,4,3,2,1,0] },
    { day: "Wed", times: [0,0,0,0,0,0,0,1,2,3,4,4,5,5,4,3,3,3,4,4,3,2,1,0] },
    { day: "Thu", times: [0,0,0,0,0,0,0,1,2,3,4,4,4,4,3,3,3,3,4,4,3,2,1,0] },
    { day: "Fri", times: [0,0,0,0,0,0,0,1,2,3,3,3,4,5,4,3,3,3,4,3,3,2,1,0] },
    { day: "Sat", times: [0,0,0,0,0,0,0,0,1,2,3,4,4,4,4,3,3,3,3,3,2,2,1,0] },
    { day: "Sun", times: [0,0,0,0,0,0,0,0,1,2,3,4,4,4,4,3,3,3,4,3,2,2,1,0] },
  ],
  linkedin: [
    { day: "Mon", times: [0,0,0,0,0,0,0,2,4,5,5,4,3,3,4,4,3,2,1,1,0,0,0,0] },
    { day: "Tue", times: [0,0,0,0,0,0,0,2,4,5,5,5,4,3,4,4,3,2,1,1,0,0,0,0] },
    { day: "Wed", times: [0,0,0,0,0,0,0,2,4,5,5,5,4,3,4,4,3,2,1,1,0,0,0,0] },
    { day: "Thu", times: [0,0,0,0,0,0,0,2,4,5,5,4,4,3,4,4,3,2,1,1,0,0,0,0] },
    { day: "Fri", times: [0,0,0,0,0,0,0,2,3,4,4,3,3,2,2,2,1,1,0,0,0,0,0,0] },
    { day: "Sat", times: [0,0,0,0,0,0,0,0,1,1,2,2,2,1,1,1,0,0,0,0,0,0,0,0] },
    { day: "Sun", times: [0,0,0,0,0,0,0,0,1,1,2,2,2,1,1,1,0,0,0,0,0,0,0,0] },
  ],
};

export const SHORT_FORM_IDEAS = [
  { niche: "Trading", ideas: [
    { hook: "I lost $5K in one trade. Here's what it taught me.", platform: "tiktok" as Platform, type: "Short", score: 92 },
    { hook: "3 chart patterns that actually work (stop using head & shoulders)", platform: "youtube" as Platform, type: "Short", score: 88 },
    { hook: "POV: Your setup finally hits after 3 hours of waiting", platform: "instagram" as Platform, type: "Reel", score: 85 },
    { hook: "The #1 mistake new traders make with stop losses", platform: "tiktok" as Platform, type: "Short", score: 91 },
    { hook: "How I turned $500 into $5K in one week (real trades)", platform: "youtube" as Platform, type: "Short", score: 95 },
  ]},
  { niche: "Music", ideas: [
    { hook: "Making a beat from scratch in 60 seconds", platform: "tiktok" as Platform, type: "Short", score: 94 },
    { hook: "Before vs after mixing — the difference is insane", platform: "instagram" as Platform, type: "Reel", score: 89 },
    { hook: "How to make your 808s hit harder (3 simple tricks)", platform: "youtube" as Platform, type: "Short", score: 87 },
    { hook: "Reacting to my first beat ever vs now", platform: "tiktok" as Platform, type: "Short", score: 90 },
  ]},
  { niche: "Lifestyle", ideas: [
    { hook: "Day in the life of a 25 year old entrepreneur in Miami", platform: "tiktok" as Platform, type: "Short", score: 93 },
    { hook: "5am routine that actually changed my life (no BS)", platform: "youtube" as Platform, type: "Short", score: 88 },
    { hook: "Things I wish I knew at 20 about building wealth", platform: "instagram" as Platform, type: "Reel", score: 86 },
  ]},
  { niche: "Luxury", ideas: [
    { hook: "What $5K gets you on a yacht in Miami for the day", platform: "tiktok" as Platform, type: "Short", score: 96 },
    { hook: "Inside tour of a 110ft superyacht", platform: "youtube" as Platform, type: "Short", score: 94 },
    { hook: "Sunset on the water hits different 🌅🛥️", platform: "instagram" as Platform, type: "Reel", score: 85 },
  ]},
  { niche: "Crypto", ideas: [
    { hook: "I built an AI that finds crypto opportunities", platform: "tiktok" as Platform, type: "Short", score: 92 },
    { hook: "How to spot a rug pull in 30 seconds", platform: "youtube" as Platform, type: "Short", score: 91 },
    { hook: "3 altcoins I'm watching for April 2026", platform: "twitter" as Platform, type: "Tweet", score: 87 },
  ]},
];
