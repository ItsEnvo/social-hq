// Muse AI Image Generation + Caption System
// Generates branded content for each account

export interface BrandConfig {
  id: string;
  name: string;
  handle: string;
  aesthetic: string;
  colorPalette: string[];
  toneOfVoice: string;
  topics: string[];
  hashtagSets: string[];
  platforms: string[]; // where to post
}

export interface GeneratedContent {
  id: string;
  brandId: string;
  imagePrompt: string;
  caption: {
    twitter: string;
    reddit: string;
    linkedin?: string;
  };
  status: "pending" | "approved" | "posted" | "rejected";
  imageUrl?: string;
  generatedAt: string;
  scheduledFor?: string;
}

export const BRANDS: BrandConfig[] = [
  {
    id: "envotrades",
    name: "ENVOTRADES",
    handle: "@ENVOTRADES",
    aesthetic: "Dark cinematic trading aesthetic. Neon charts, city skylines at night, luxury lifestyle mixed with market data. Think Bloomberg terminal meets Miami nightlife.",
    colorPalette: ["#00e5ff", "#0a0e1a", "#fbbf24", "#10b981", "#ef4444"],
    toneOfVoice: "Confident, direct, no-BS trader who's actually profitable. Mix of education and flexing results. Never desperate.",
    topics: [
      "Price action setups and breakdowns",
      "Trading psychology and discipline",
      "Market structure analysis",
      "Risk management lessons",
      "Lifestyle of a disciplined trader",
      "Weekly market previews",
      "Trade recaps and lessons learned",
    ],
    hashtagSets: ["#trading #forex #crypto #daytrading #priceaction #stockmarket #tradinglifestyle"],
    platforms: ["twitter", "reddit"],
  },
  {
    id: "phantomlabs",
    name: "PhantomLabs AI",
    handle: "@PhantomLabsAI",
    aesthetic: "Futuristic AI/crypto sci-fi. Dark backgrounds with cyan and purple neon. Circuit patterns, neural networks, holographic interfaces. Think Blade Runner meets Silicon Valley.",
    colorPalette: ["#00e5ff", "#a855f7", "#050810", "#10b981", "#fbbf24"],
    toneOfVoice: "Visionary tech company building the future. Smart but accessible. Hints at powerful technology without being cringe. Think early-stage Stripe or OpenAI comms.",
    topics: [
      "AI agent capabilities and demos",
      "Crypto intelligence insights",
      "Product teasers and feature drops",
      "The future of AI + finance",
      "Behind the scenes of building AI",
      "Community and early adopter benefits",
    ],
    hashtagSets: ["#AI #crypto #web3 #defi #blockchain #artificialintelligence #fintech #solana"],
    platforms: ["twitter", "reddit", "linkedin"],
  },
  {
    id: "growiq",
    name: "GrowIQ Digital",
    handle: "@GrowIQDigital",
    aesthetic: "Clean, modern agency aesthetic. Gradient backgrounds (purple to blue), clean typography, professional but creative. Think Webflow meets HubSpot branding.",
    colorPalette: ["#a78bfa", "#3b82f6", "#10b981", "#f8fafc", "#1e293b"],
    toneOfVoice: "Expert digital agency that delivers results. Data-driven, professional, but not boring. Show case studies and wins. Position as premium.",
    topics: [
      "Digital marketing tips and strategies",
      "Client success stories and case studies",
      "SEO, paid ads, and conversion optimization",
      "Website design best practices",
      "Agency life and behind the scenes",
      "Industry trends and predictions",
    ],
    hashtagSets: ["#digitalmarketing #agency #SEO #growthhacking #marketing #webdesign #business"],
    platforms: ["twitter", "reddit", "linkedin"],
  },
];

// Generate image prompt for a brand
export function generateImagePrompt(brand: BrandConfig, topic?: string): string {
  const selectedTopic = topic || brand.topics[Math.floor(Math.random() * brand.topics.length)];
  
  return `Create a visually striking social media graphic. ${brand.aesthetic}. Topic: "${selectedTopic}". Colors: ${brand.colorPalette.join(", ")}. Style: 1080x1080 square format, bold text overlay area, cinematic lighting. No faces. Professional quality.`;
}

// Generate captions per platform
export function generateCaptions(brand: BrandConfig, topic: string): GeneratedContent["caption"] {
  // In production, this calls an LLM. For now, template-based.
  const twitterTemplates: Record<string, string[]> = {
    envotrades: [
      `${topic}\n\nThe market doesn't care about your feelings. It rewards preparation.\n\n${brand.hashtagSets[0]}`,
      `Most traders lose because they trade their emotions, not the chart.\n\n${topic}\n\n${brand.hashtagSets[0]}`,
      `${topic}\n\nPatience isn't just a virtue in trading — it's the whole game.\n\n${brand.hashtagSets[0]}`,
    ],
    phantomlabs: [
      `${topic}\n\nOur AI agents are watching the market 24/7 so you don't have to.\n\n${brand.hashtagSets[0]}`,
      `The future of crypto intelligence is here.\n\n${topic}\n\n${brand.hashtagSets[0]}`,
      `${topic}\n\nBuilding tools that give you an unfair advantage. 🤖\n\n${brand.hashtagSets[0]}`,
    ],
    growiq: [
      `${topic}\n\nYour competitor's digital presence shouldn't outshine yours.\n\n${brand.hashtagSets[0]}`,
      `Results > promises.\n\n${topic}\n\nThat's the GrowIQ difference.\n\n${brand.hashtagSets[0]}`,
      `${topic}\n\nDigital growth isn't luck — it's strategy.\n\n${brand.hashtagSets[0]}`,
    ],
  };

  const templates = twitterTemplates[brand.id] || twitterTemplates.envotrades;
  const twitterCaption = templates[Math.floor(Math.random() * templates.length)];

  // Reddit: more conversational, no hashtags
  const redditCaption = `${topic} — ${brand.toneOfVoice.split(".")[0]}. What are your thoughts?`;

  // LinkedIn: professional, longer form
  const linkedinCaption = brand.platforms.includes("linkedin")
    ? `${topic}\n\nAt ${brand.name}, we believe in building with intention. Here's what we've learned:\n\n1. Consistency beats intensity\n2. Data drives decisions\n3. The best time to start was yesterday — the second best is now\n\nWhat's your take? 👇`
    : undefined;

  return { twitter: twitterCaption, reddit: redditCaption, linkedin: linkedinCaption };
}

// Generate daily batch (2 per brand)
export function generateDailyBatch(): GeneratedContent[] {
  const batch: GeneratedContent[] = [];
  const now = new Date().toISOString();

  for (const brand of BRANDS) {
    for (let i = 0; i < 2; i++) {
      const topic = brand.topics[Math.floor(Math.random() * brand.topics.length)];
      batch.push({
        id: `${brand.id}-${Date.now()}-${i}`,
        brandId: brand.id,
        imagePrompt: generateImagePrompt(brand, topic),
        caption: generateCaptions(brand, topic),
        status: "pending",
        generatedAt: now,
      });
    }
  }

  return batch;
}
