// Week 1 Content Scripts — ENVOTRADES

export interface ContentScript {
  id: string;
  title: string;
  type: "short" | "long-video" | "livestream";
  platform: string[];
  status: "script-ready" | "shoot" | "editing" | "scheduled" | "posted";
  scheduledDay: string;
  hook: string;
  script: string;
  duration: string;
  tips: string[];
  hashtags: string[];
  thumbnailIdea?: string;
}

export function getWeek1Scripts(): ContentScript[] {
  return [
    // === SHORTS ===
    {
      id: "w1-short-1",
      title: "The #1 Mistake Traders Make With Stop Losses",
      type: "short",
      platform: ["youtube", "tiktok", "instagram"],
      status: "script-ready",
      scheduledDay: "Tuesday Apr 1",
      duration: "45-60 sec",
      hook: "Stop moving your stop loss. I'm serious.",
      script: `[HOOK — first 1 second, start mid-sentence]
"Stop moving your stop loss. I'm serious."

[PROBLEM — 5 sec]
"Every new trader does this. You set your stop at 50 points, the trade goes against you, and you move it to 80… then 100… then you're praying."

[STORY — 10 sec]
"I used to do this. I turned a planned $100 loss into a $500 loss because I couldn't accept being wrong."

[LESSON — 15 sec]
"Here's the truth — your stop loss is not your enemy. It's your insurance policy. You set it BEFORE the trade because that's when you're thinking clearly. Once you're in the trade, emotions take over."

[RULE — 10 sec]
"My rule: if I move my stop, I'm done for the day. Period. That one rule saved my account."

[CTA — 5 sec]
"Follow for more real trading lessons. Link in bio for my live trading community."`,
      tips: [
        "Film talking head, straight to camera",
        "Show a chart example on screen briefly (picture-in-picture)",
        "Intense energy on the hook — almost angry",
        "Captions ON (80% watch muted)",
      ],
      hashtags: ["#trading", "#stoploss", "#daytrading", "#tradingmistakes", "#forex", "#futures", "#riskmanagement", "#tradingpsychology"],
    },
    {
      id: "w1-short-2",
      title: "I Lost $500 in 30 Seconds",
      type: "short",
      platform: ["youtube", "tiktok", "instagram"],
      status: "script-ready",
      scheduledDay: "Tuesday Apr 1",
      duration: "45-60 sec",
      hook: "I just lost $500 in 30 seconds. Watch this.",
      script: `[HOOK — show screen recording of the losing trade]
"I just lost $500 in 30 seconds. Watch this."

[SHOW THE LOSS — 10 sec]
[Screen recording: show the trade going against you, SL getting hit, P&L going red]

[REACTION — 5 sec]
[Your real reaction — calm, not panicking]
"That's trading. It happens."

[THE LESSON — 15 sec]
"But here's what most people don't understand — that loss was PLANNED. I risked 1% of my account. I knew exactly what I'd lose before I entered. That's the difference between a gambler and a trader."

[THE MATH — 10 sec]
"I lost $500 on that trade. But my last 4 trades made me $2,200. That's what a positive R:R does for you."

[CTA — 5 sec]
"This is how real trading works. Follow for more. Link in bio."`,
      tips: [
        "MUST have real screen recording of a loss",
        "Stay calm in the reaction — that's what impresses people",
        "Show the actual P&L number",
        "This format ALWAYS goes viral — real losses with lessons",
      ],
      hashtags: ["#trading", "#tradingloss", "#daytrading", "#realtalk", "#forex", "#futures", "#tradinglife", "#accountability"],
    },
    {
      id: "w1-short-3",
      title: "3 Signs a Trade Is About to Reverse",
      type: "short",
      platform: ["youtube", "tiktok", "instagram"],
      status: "script-ready",
      scheduledDay: "Wednesday Apr 2",
      duration: "50-60 sec",
      hook: "If you see these 3 things, get out immediately.",
      script: `[HOOK]
"If you see these 3 things happening, get out of your trade immediately."

[SIGN 1 — 10 sec]
"Number 1 — Long wicks on the candles. When you see wicks getting longer and longer in the direction of your trade, that means buyers or sellers are getting exhausted. The move is running out of steam."
[Show chart example]

[SIGN 2 — 10 sec]
"Number 2 — Volume is dying. If price is pushing up but volume is dropping, that's a divergence. Smart money is stepping away. You should too."
[Show chart example]

[SIGN 3 — 10 sec]
"Number 3 — Break of the last swing point. If price breaks the last higher low in an uptrend, or the last lower high in a downtrend — the structure is broken. Get out."
[Show chart example]

[CTA — 5 sec]
"Save this for your next session. Follow for daily setups."`,
      tips: [
        "Screen recording with chart markup",
        "Draw arrows/circles on the chart as you talk",
        "Fast-paced, educational, high value",
        "This type of content gets saved and shared",
      ],
      hashtags: ["#trading", "#technicalanalysis", "#priceaction", "#daytrading", "#forextips", "#tradingsetup", "#chartpatterns", "#tradingeducation"],
    },
    {
      id: "w1-short-4",
      title: "POV: Your Setup Finally Hits",
      type: "short",
      platform: ["youtube", "tiktok", "instagram"],
      status: "script-ready",
      scheduledDay: "Thursday Apr 3",
      duration: "30-45 sec",
      hook: "[Screen recording of a winning trade playing out]",
      script: `[NO TALKING — just vibes]

[Screen: Show your TradingView chart. Trade entry marked. Price consolidating.]

[Text overlay: "POV: You waited 3 hours for this setup"]

[Price starts moving in your direction]

[Text overlay: "TP1 hit ✅"]

[Price keeps running]

[Text overlay: "TP2 hit ✅✅"]

[Cut to: Your reaction — subtle smile, lean back, maybe a fist pump]

[Text overlay: "Patience always pays 💎"]

[End screen: "Follow @ENVOTRADES for daily setups"]

[Use trending audio — instrumental, motivational]`,
      tips: [
        "Use screen recording of a REAL winning trade",
        "Find trending audio on TikTok — instrumental/motivational",
        "The less you say, the better — let the chart do the talking",
        "This format is HIGHLY shareable",
        "Post at 7 PM for max engagement",
      ],
      hashtags: ["#trading", "#pov", "#daytrading", "#tradingwin", "#patience", "#forex", "#futures", "#tradinglifestyle"],
    },
    {
      id: "w1-short-5",
      title: "Stop Using These Indicators",
      type: "short",
      platform: ["youtube", "tiktok", "instagram"],
      status: "script-ready",
      scheduledDay: "Friday Apr 4",
      duration: "45-60 sec",
      hook: "Delete RSI. Delete MACD. Here's what actually works.",
      script: `[HOOK — controversial, gets comments]
"Delete RSI. Delete MACD. Delete Bollinger Bands. Here's what actually works."

[WHY — 10 sec]
"These indicators are lagging. They tell you what ALREADY happened. By the time RSI says overbought, the move is done. You're the last one in."

[WHAT TO USE — 20 sec]
"Here's what I actually use:"

"Number 1 — Price action. Candlestick patterns at key levels. The chart tells you everything if you know how to read it."

"Number 2 — Market structure. Higher highs, higher lows. Break of structure. That's it."

"Number 3 — Volume. Where is the money flowing? Volume doesn't lie."

[THE TRUTH — 10 sec]
"I went from losing money with 6 indicators on my chart to being profitable with just these 3 things. Simplify your trading."

[CTA — 5 sec]
"Comment what indicators you use. Follow for more."`,
      tips: [
        "This WILL get hate comments — that's the point",
        "Comments = engagement = algorithm pushes it",
        "Be confident and direct — don't hedge",
        "Show your clean chart vs a cluttered chart side by side",
        "Ask a question at the end to drive comments",
      ],
      hashtags: ["#trading", "#indicators", "#RSI", "#MACD", "#priceaction", "#daytrading", "#tradingsetup", "#controversial", "#tradingtips"],
    },
    // === LONG-FORM ===
    {
      id: "w1-long-1",
      title: "How I Find Setups in 5 Minutes — My Exact Process",
      type: "long-video",
      platform: ["youtube"],
      status: "script-ready",
      scheduledDay: "Thursday Apr 3",
      duration: "10-15 min",
      hook: "I'm going to show you exactly how I find trades every single morning. No fluff. Just the process.",
      script: `[INTRO — 30 sec]
"I'm going to show you my exact process for finding setups every morning. This is what I do before the New York session opens, every single day. No indicators. No complicated system. Just price action and structure. Let's get into it."

[SECTION 1: PRE-MARKET ROUTINE — 3 min]
"First thing I do is check the economic calendar. If there's CPI, FOMC, NFP — I know to be careful or sit out. Then I pull up my 3 instruments — US30, NAS100, and Gold."

[Screen record TradingView]
"I start on the daily chart. Where are we in the bigger picture? Is the trend up, down, or ranging? Then I drop to the 4-hour. Where are the key levels?"

[Show marking key levels on chart]

[SECTION 2: FINDING THE SETUP — 4 min]
"Now I go to the 15-minute chart. I'm looking for 3 things:"
"1. A key level from the higher timeframe"
"2. A candlestick pattern at that level — engulfing, pin bar, or a break and retest"
"3. Confluence — does the structure agree? Is volume confirming?"

[Walk through a real example from a recent trade]

[SECTION 3: ENTRY, STOP, AND TARGET — 3 min]
"Entry is after confirmation. I don't predict — I react. My stop goes below the swing low or above the swing high. My target is the next key level."

[Show exact entry, SL, TP on chart]

"Risk-to-reward needs to be at least 1:2. If it's not, I don't take the trade."

[SECTION 4: LIVE EXAMPLE — 3 min]
[Show a recent real trade from start to finish]
"Here's a trade from yesterday. I saw this level on the 4-hour, dropped to the 15, got this candle, entered here, stop here, target here. Hit TP2 in 45 minutes."

[OUTRO — 1 min]
"That's it. That's the whole process. No secret indicator. No magic formula. Just structure, levels, and patience. If you want to see me do this live every morning, join EQT Academy — link in the description. Subscribe and I'll see you in the next one."`,
      tips: [
        "Screen record your ACTUAL TradingView walkthrough",
        "Use a real recent trade as the example",
        "Keep energy up — don't sound like you're reading",
        "Cut out any dead air in editing",
        "Thumbnail: split screen — messy chart vs clean chart. Text: 'MY EXACT PROCESS'",
      ],
      thumbnailIdea: "Split screen: LEFT = chart with 10 indicators (red X over it), RIGHT = your clean chart with just levels. Bold text: 'MY 5-MIN PROCESS'",
      hashtags: ["#trading", "#tradingsetup", "#howtotradefutures", "#US30", "#NAS100", "#priceaction", "#daytrading", "#tradingprocess"],
    },
    {
      id: "w1-long-2",
      title: "I Built an AI That Tracks Every Trade I Take",
      type: "long-video",
      platform: ["youtube"],
      status: "script-ready",
      scheduledDay: "Sunday Apr 6 (record) → Monday Apr 7 (upload)",
      duration: "8-12 min",
      hook: "What if you could verify a trader's win rate in real time? I built that.",
      script: `[INTRO — 30 sec]
"Every trading guru tells you they're profitable. Nobody can prove it. So I built an AI bot that tracks every single trade I take — in real time, in front of my entire community. Let me show you how it works."

[SECTION 1: THE PROBLEM — 2 min]
"The trading education space is full of cap. People showing rented Lambos, fake P&L screenshots, and 'signals' that never get tracked. How do you know who's real?"

"I wanted to build something where every trade is logged, every win and loss is public, and the numbers don't lie."

[SECTION 2: THE BOT — 3 min]
[Screen record: show EQT Academy Discord]
"This is EQT Academy. When I post a signal, the bot automatically logs it."
[Show a signal being posted]
"When I follow up with the result — TP1 hit, TP2 hit, or SL hit — the bot records it and updates the tracker in real time."
[Show the tracker card]

"This week: X targets hit, X stop losses. That's a X% win rate. And anyone in the community can see it."

[SECTION 3: THE TRACKER CARD — 2 min]
[Show the branded EQT tracker card in detail]
"Every day after the session, this card gets posted. Today, this week, this month, all time. Full transparency."

[SECTION 4: WHY THIS MATTERS — 2 min]
"If a trader won't track their results publicly, ask yourself why. I track mine because I'm confident in my process. And I want my students to see that consistency is real — it's not just something people talk about."

[OUTRO — 1 min]
"If you want access to these signals, the live trading sessions, and this verified track record, join EQT Academy. Link in the description. $200 a month or $50 a week. Subscribe to this channel for free content every week."`,
      tips: [
        "This video positions you as DIFFERENT from every other trading channel",
        "Show the actual Discord bot working",
        "Screen record the signals, results, and tracker card",
        "This video will age well — link to it anytime someone questions your track record",
        "Thumbnail: the tracker card image + 'VERIFIED WIN RATE' text",
      ],
      thumbnailIdea: "Your tracker card on a dark background, glowing. Bold text: 'I TRACK EVERY TRADE' with a checkmark",
      hashtags: ["#trading", "#winrate", "#accountability", "#tradingbot", "#AI", "#daytrading", "#tradingsignals", "#verified"],
    },
    // === LIVESTREAM ===
    {
      id: "w1-live-1",
      title: "🔴 LIVE Trading US30 & Gold — April 1 | Real Entries, Real Exits",
      type: "livestream",
      platform: ["youtube"],
      status: "script-ready",
      scheduledDay: "Tuesday Apr 1 — 9:15 AM ET",
      duration: "60-90 min",
      hook: "Live trading. Real money. No fake setups.",
      script: `[PRE-STREAM — start 15 min before market open]
- Camera on, charts on screen
- "Good morning everyone, welcome to the live trading session"
- Review pre-market: levels, economic events, bias
- Mark key levels on US30, NAS100, Gold

[MARKET OPEN — 9:30 AM]
- "Market's open. Let's see what we get."
- Narrate what you're seeing in real time
- Call out setups as they form: "Watching this level on US30..."
- When you enter: "I'm going long here. Entry at X. Stop at X. Target X."
- When you hit TP or SL: "TP1 hit. Moving stop to break even."

[DURING SESSION]
- Answer chat questions between trades
- Explain WHY you're taking or not taking trades
- "I'm not trading this — structure is messy. I'm waiting."
- Be real about losses: "SL hit. That's the game. On to the next one."

[WRAP UP — after main moves]
- Recap the session: "Today we took X trades. X wins, X losses."
- "If you want these signals every day, join EQT Academy. Link in the description."
- "I'll see you tomorrow. Stay disciplined."`,
      tips: [
        "Start 15 min early for pre-market analysis",
        "Have your charts full screen with a face cam overlay",
        "Be yourself — talk naturally, don't perform",
        "The best content comes from real reactions to real moves",
        "Pin a comment with your Whop link during the stream",
        "After stream: Opus Clip auto-generates 5-10 Shorts from best moments",
      ],
      hashtags: ["#livetrading", "#daytrading", "#US30", "#gold", "#XAUUSD", "#futures", "#trading", "#realtrading"],
    },
  ];
}
