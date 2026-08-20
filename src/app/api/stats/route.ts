import { NextResponse } from "next/server";

const IG_TOKENS: Record<string, string> = {
  envotrades: process.env.INSTAGRAM_TOKEN_ENVOTRADES || "",
  phantomlabsai: process.env.INSTAGRAM_TOKEN_PHANTOM || "",
  growiqdigital: process.env.INSTAGRAM_TOKEN_GROWIQ || "",
  aurapexrentals: process.env.INSTAGRAM_TOKEN_AURAPEX || "",
};

const IG_IDS: Record<string, string> = {
  envotrades: "24809344745430766",
  phantomlabsai: "34704576642522889",
  growiqdigital: "27160224533578268",
  aurapexrentals: "34681346564844319",
};

const FB_PAGE_IDS: Record<string, string> = {
  "EQT Academy": "882973214897867",
  "PhantomLabsai": "853978887802450",
  "Grow IQ Digital": "873181455877541",
  "Aurapex Rentals": "838113142726928",
  "The Baba Recording Studios": "421354227728752",
};

async function fetchIG(username: string) {
  const token = IG_TOKENS[username];
  const id = IG_IDS[username];
  if (!token || !id) return null;
  try {
    const res = await fetch(
      `https://graph.instagram.com/v22.0/${id}?fields=id,username,media_count,followers_count,follows_count&access_token=${token}`,
      { next: { revalidate: 300 } }
    );
    return res.ok ? await res.json() : null;
  } catch { return null; }
}

async function fetchFBPages() {
  const token = process.env.FACEBOOK_USER_TOKEN;
  if (!token) return [];
  try {
    const res = await fetch(
      `https://graph.facebook.com/v22.0/me/accounts?limit=50&fields=name,id,followers_count,fan_count&access_token=${token}`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch { return []; }
}

export async function GET() {
  const [envotrades, phantomlabsai, growiqdigital, aurapexrentals, fbPages] = await Promise.all([
    fetchIG("envotrades"),
    fetchIG("phantomlabsai"),
    fetchIG("growiqdigital"),
    fetchIG("aurapexrentals"),
    fetchFBPages(),
  ]);

  return NextResponse.json({
    instagram: { envotrades, phantomlabsai, growiqdigital, aurapexrentals },
    facebook: fbPages,
    lastUpdated: new Date().toISOString(),
  });
}
