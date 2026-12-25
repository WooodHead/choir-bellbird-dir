export interface ComparePair { slug: string; a: string; b: string; title: string; focus: string; }
export interface BudgetScenario { slug: string; title: string; persona: string; attendance: number; campuses: number; cycle: "annual" | "monthly"; }
export interface GuideMeta { slug: string; title: string; summary: string; }

export const COMPARE_PAIRS: ComparePair[] = [
  {
    "slug": "planning-center-vs-breeze",
    "a": "planning-center",
    "b": "breeze",
    "title": "Planning Center vs Breeze ChMS (2026 Pricing)",
    "focus": "Modular free base vs flat $72/mo ChMS"
  },
  {
    "slug": "planning-center-vs-churchtrac",
    "a": "planning-center",
    "b": "churchtrac",
    "title": "Planning Center vs ChurchTrac (2026 Pricing)",
    "focus": "Modular add-ons vs attendance-tiered all-in-one"
  },
  {
    "slug": "planning-center-vs-chmeetings",
    "a": "planning-center",
    "b": "chmeetings",
    "title": "Planning Center vs ChMeetings (2026 Pricing)",
    "focus": "Enterprise modular ecosystem vs $0\u2013$60/mo capped suite"
  },
  {
    "slug": "churchtrac-vs-chmeetings",
    "a": "churchtrac",
    "b": "chmeetings",
    "title": "ChurchTrac vs ChMeetings (2026 Pricing)",
    "focus": "75\u2013UNL name tiers vs 50\u2013UNL people tiers"
  },
  {
    "slug": "churchtrac-vs-breeze",
    "a": "churchtrac",
    "b": "breeze",
    "title": "ChurchTrac vs Breeze ChMS (2026 Pricing)",
    "focus": "Attendance-tiered fund accounting vs flat $72/mo"
  },
  {
    "slug": "churchtrac-vs-one-church",
    "a": "churchtrac",
    "b": "one-church",
    "title": "ChurchTrac vs One Church Software (2026 Pricing)",
    "focus": "Value all-in-one tiers vs Core+ multi-campus tools"
  },
  {
    "slug": "tithely-vs-donorbox",
    "a": "tithely",
    "b": "donorbox",
    "title": "Tithely vs Donorbox (2026 Pricing)",
    "focus": "Church-native $0 giving vs nonprofit $0/$150 Pro suite"
  },
  {
    "slug": "tithely-vs-givebutter",
    "a": "tithely",
    "b": "givebutter",
    "title": "Tithely vs Givebutter (2026 Pricing)",
    "focus": "Traditional church fees vs tip-supported fundraising"
  },
  {
    "slug": "tithely-vs-zeffy",
    "a": "tithely",
    "b": "zeffy",
    "title": "Tithely vs Zeffy (2026 Pricing)",
    "focus": "Card processing fees vs 100% donor-tip zero-fee model"
  },
  {
    "slug": "donorbox-vs-givebutter",
    "a": "donorbox",
    "b": "givebutter",
    "title": "Donorbox vs Givebutter (2026 Pricing)",
    "focus": "Pro $150/mo lower fees vs $0\u2013$129/mo modern suite"
  },
  {
    "slug": "givebutter-vs-zeffy",
    "a": "givebutter",
    "b": "zeffy",
    "title": "Givebutter vs Zeffy (2026 Pricing)",
    "focus": "Optional Plus CRM tiers vs $0 all-included fundraising"
  },
  {
    "slug": "breeze-vs-tithely",
    "a": "breeze",
    "b": "tithely",
    "title": "Breeze ChMS vs Tithely (2026 Pricing)",
    "focus": "Standalone $72/mo ChMS vs $119/mo All-Access suite"
  },
  {
    "slug": "breeze-vs-elvanto",
    "a": "breeze",
    "b": "elvanto",
    "title": "Breeze ChMS vs Elvanto (2026 Pricing)",
    "focus": "Flat $72/mo unlimited profiles vs active-adult bands"
  },
  {
    "slug": "elvanto-vs-chmeetings",
    "a": "elvanto",
    "b": "chmeetings",
    "title": "Elvanto vs ChMeetings (2026 Pricing)",
    "focus": "Active-adult pricing + setup fee vs $0\u2013$60/mo capped"
  },
  {
    "slug": "one-church-vs-faith-teams",
    "a": "one-church",
    "b": "faith-teams",
    "title": "One Church Software vs Faith Teams (2026 Pricing)",
    "focus": "Profile-tiered ChMS vs flat $75/mo Community+ bundle"
  },
  {
    "slug": "faith-teams-vs-church-app-live",
    "a": "faith-teams",
    "b": "church-app-live",
    "title": "Faith Teams vs ChurchSpring (2026 Pricing)",
    "focus": "Flat $75/mo suite vs ChurchSpring Sprout $490/yr"
  },
  {
    "slug": "flocknote-vs-text-in-church",
    "a": "flocknote",
    "b": "text-in-church",
    "title": "Flocknote vs Text In Church (2026 Pricing)",
    "focus": "40-member free comms vs credit-based two-way texting"
  },
  {
    "slug": "text-in-church-vs-slicktext-ch",
    "a": "text-in-church",
    "b": "slicktext-ch",
    "title": "Text In Church vs SlickText (2026 Pricing)",
    "focus": "Ministry workflows vs general SMS credit scaling"
  },
  {
    "slug": "flocknote-vs-brevo-ch",
    "a": "flocknote",
    "b": "brevo-ch",
    "title": "Flocknote vs Brevo (2026 Pricing)",
    "focus": "Church email/SMS giving vs general email marketing"
  },
  {
    "slug": "proclaim-faithlife-vs-freeshow-oss",
    "a": "proclaim-faithlife",
    "b": "freeshow-oss",
    "title": "Proclaim vs FreeShow (2026 Pricing)",
    "focus": "Cloud presentation license vs GPL-3.0 desktop presenter"
  },
  {
    "slug": "boxcast-vs-castr-ch",
    "a": "boxcast",
    "b": "castr-ch",
    "title": "BoxCast vs Castr (2026 Pricing)",
    "focus": "Managed church broadcast vs budget RTMP multistreaming"
  },
  {
    "slug": "boxcast-vs-obs-studio-oss",
    "a": "boxcast",
    "b": "obs-studio-oss",
    "title": "BoxCast vs OBS Studio (2026 Pricing)",
    "focus": "Turnkey cloud streaming vs GPL-2.0 encoder control"
  },
  {
    "slug": "streamyard-ch-vs-ecamm-ch",
    "a": "streamyard-ch",
    "b": "ecamm-ch",
    "title": "StreamYard vs Ecamm Live (2026 Pricing)",
    "focus": "Browser studio seats vs macOS native live switcher"
  },
  {
    "slug": "streamyard-ch-vs-switcher-studio",
    "a": "streamyard-ch",
    "b": "switcher-studio",
    "title": "StreamYard vs Switcher Studio (2026 Pricing)",
    "focus": "Remote browser guests vs multi-iPad sanctuary switching"
  },
  {
    "slug": "owncast-oss-vs-castr-ch",
    "a": "owncast-oss",
    "b": "castr-ch",
    "title": "Owncast vs Castr (2026 Pricing)",
    "focus": "MIT self-hosted stream vs managed cloud CDN relay"
  },
  {
    "slug": "churchcrm-oss-vs-churchtrac",
    "a": "churchcrm-oss",
    "b": "churchtrac",
    "title": "ChurchCRM vs ChurchTrac (2026 Pricing)",
    "focus": "MIT self-hosted ChMS vs hosted $29\u2013$119/mo suite"
  },
  {
    "slug": "b1admin-oss-vs-chmeetings",
    "a": "b1admin-oss",
    "b": "chmeetings",
    "title": "B1Admin vs ChMeetings (2026 Pricing)",
    "focus": "MIT ChurchApps admin vs hosted $0\u2013$60/mo ChMS"
  },
  {
    "slug": "church-podcast-vs-transistor-ch",
    "a": "church-podcast",
    "b": "transistor-ch",
    "title": "Buzzsprout vs Transistor (2026 Pricing)",
    "focus": "Hour-capped sermon audio vs download-tiered unlimited shows"
  },
  {
    "slug": "transistor-ch-vs-captivate-ch",
    "a": "transistor-ch",
    "b": "captivate-ch",
    "title": "Transistor vs Captivate (2026 Pricing)",
    "focus": "Multi-show ministry network vs annual $17/mo starter"
  },
  {
    "slug": "ministry-pass-vs-pulpit-ai",
    "a": "ministry-pass",
    "b": "pulpit-ai",
    "title": "Ministry Pass vs Pulpit AI (2026 Pricing)",
    "focus": "Sermon series prep library vs AI sermon clip repurposing"
  }
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  {
    "slug": "church-plant-40-annual",
    "title": "Church Plant (40 members, Annual)",
    "persona": "New launch staying under free tiers before building reserves.",
    "attendance": 40,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "house-church-60-annual",
    "title": "Small Fellowship (60 weekly, Annual)",
    "persona": "Volunteer-led fellowship needing simple roster and giving.",
    "attendance": 60,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "neighborhood-church-75-monthly",
    "title": "Neighborhood Church (75 weekly, Monthly)",
    "persona": "Single-campus church testing monthly month-to-month flexibility.",
    "attendance": 75,
    "campuses": 1,
    "cycle": "monthly"
  },
  {
    "slug": "parish-100-annual",
    "title": "Growing Parish (100 weekly, Annual)",
    "persona": "First paid ChMS band plus online giving and slides.",
    "attendance": 100,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "community-125-annual",
    "title": "Community Church (125 weekly, Annual)",
    "persona": "Moving past entry ChurchTrac 125-name tier.",
    "attendance": 125,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "chapel-150-monthly",
    "title": "Local Chapel (150 weekly, Monthly)",
    "persona": "Mid-size congregation balancing texting and check-in.",
    "attendance": 150,
    "campuses": 1,
    "cycle": "monthly"
  },
  {
    "slug": "suburban-200-annual",
    "title": "Suburban Congregation (200 weekly, Annual)",
    "persona": "Standard single-campus benchmark for worship and ChMS.",
    "attendance": 200,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "suburban-250-annual",
    "title": "Single-Campus 250 (250 weekly, Annual)",
    "persona": "Exact ceiling for ChMeetings Small and ChurchTrac 250 bands.",
    "attendance": 250,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "bilingual-300-annual",
    "title": "Bilingual Church (300 weekly, Annual)",
    "persona": "Crosses 250-profile step-up on tiered directories.",
    "attendance": 300,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "midsize-400-monthly",
    "title": "Mid-Size Church (400 weekly, Monthly)",
    "persona": "Active volunteer teams plus dedicated sermon livestreaming.",
    "attendance": 400,
    "campuses": 1,
    "cycle": "monthly"
  },
  {
    "slug": "regional-500-annual",
    "title": "Regional Church (500 weekly, Annual)",
    "persona": "Hits ChurchTrac 500 and ChMeetings Medium ceilings.",
    "attendance": 500,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "regional-500-monthly",
    "title": "Regional Church (500 weekly, Monthly)",
    "persona": "Compare annual savings vs monthly billing at 500 weekly.",
    "attendance": 500,
    "campuses": 1,
    "cycle": "monthly"
  },
  {
    "slug": "growing-750-annual",
    "title": "Growing 750 (750 weekly, Annual)",
    "persona": "Preparing for multi-service check-in and fund accounting.",
    "attendance": 750,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "thousand-1000-annual",
    "title": "1,000-Member Church (1,000 weekly, Annual)",
    "persona": "High-tier single campus comparing flat vs unlimited caps.",
    "attendance": 1000,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "two-campus-400-annual",
    "title": "Two Campuses (400 weekly, Annual)",
    "persona": "First per-campus license multiplier for projection and rooms.",
    "attendance": 400,
    "campuses": 2,
    "cycle": "annual"
  },
  {
    "slug": "two-campus-600-monthly",
    "title": "Two Campuses (600 weekly, Monthly)",
    "persona": "Two worship sanctuaries streaming simultaneously.",
    "attendance": 600,
    "campuses": 2,
    "cycle": "monthly"
  },
  {
    "slug": "three-campus-900-annual",
    "title": "Three Campuses (900 weekly, Annual)",
    "persona": "Per-campus rates triple while flat caps stay steady.",
    "attendance": 900,
    "campuses": 3,
    "cycle": "annual"
  },
  {
    "slug": "three-campus-1200-monthly",
    "title": "Three Campuses (1,200 weekly, Monthly)",
    "persona": "Multi-site communications and room scheduling stack.",
    "attendance": 1200,
    "campuses": 3,
    "cycle": "monthly"
  },
  {
    "slug": "four-campus-1500-annual",
    "title": "Four Campuses (1,500 weekly, Annual)",
    "persona": "Multi-site network evaluating self-hosted OSS vs SaaS.",
    "attendance": 1500,
    "campuses": 4,
    "cycle": "annual"
  },
  {
    "slug": "five-campus-2000-annual",
    "title": "Five Campuses (2,000 weekly, Annual)",
    "persona": "Five sanctuaries comparing per-campus broadcast licenses.",
    "attendance": 2000,
    "campuses": 5,
    "cycle": "annual"
  },
  {
    "slug": "nonprofit-giving-only-100",
    "title": "Giving-Focused Ministry (100 donors, Annual)",
    "persona": "Comparing $0 donor-tip giving vs flat SaaS fees.",
    "attendance": 100,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "media-first-300-annual",
    "title": "Broadcast-First Church (300 weekly, Annual)",
    "persona": "Prioritizing 1080p streaming, podcasting, and sermon clips.",
    "attendance": 300,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "oss-hybrid-200-annual",
    "title": "Hybrid Open-Source Stack (200 weekly, Annual)",
    "persona": "Pairing FreeShow/OBS/ChurchCRM with low-fee online giving.",
    "attendance": 200,
    "campuses": 1,
    "cycle": "annual"
  },
  {
    "slug": "multisite-network-2500",
    "title": "Multi-Site Network (2,500 weekly, 6 Campuses)",
    "persona": "Six-site benchmark for board budgeting and RFQ review.",
    "attendance": 2500,
    "campuses": 6,
    "cycle": "annual"
  }
];

export const GUIDES: GuideMeta[] = [
  {
    "slug": "chms-and-attendance-tier-pricing-2026",
    "title": "2026 Church Management (ChMS) & Attendance-Tier Pricing Guide",
    "summary": "Verified comparison of profile-capped, active-adult, flat-rate, and modular ChMS plans from $0 to $119/mo."
  },
  {
    "slug": "church-online-giving-and-accounting-fees-2026",
    "title": "2026 Church Online Giving, Platform Fees & Fund Accounting Guide",
    "summary": "How $0 tip-supported platforms, card/ACH rates, Donorbox Pro, and treasurer accounting tools affect net gifts."
  },
  {
    "slug": "worship-projection-livestream-and-texting-fees-2026",
    "title": "2026 Worship Projection, Livestreaming, Podcast & Texting Costs",
    "summary": "Side-by-side pricing for Proclaim, BoxCast, Castr, StreamYard, Ecamm, Switcher, Text In Church, and SlickText."
  },
  {
    "slug": "open-source-church-worship-and-livestream-audit-2026",
    "title": "2026 Open-Source Church, Worship & Livestream Software Audit",
    "summary": "SPDX-verified review of 12 active repositories (107,779 stars), 1 media-skipped repo, and 4 excluded projects."
  }
];
