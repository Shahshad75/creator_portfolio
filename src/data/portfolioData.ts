/**
 * ⭐ ALL PORTFOLIO CONTENT LIVES HERE ⭐
 *
 * Everything wrapped in [BRACKETS] or marked "PLACEHOLDER" is sample content —
 * replace it with your own name, handle, stats, posts and brand collabs.
 * Images: drop files into /public/assets/... and point the paths below at them.
 */
import { ProjectItem, ExperimentItem, SkillCategory, CapabilityItem, BrandItem } from '../types/portfolio';

// ─── Identity ────────────────────────────────────────────────────────────────
export const CREATOR = {
  firstName: "SHAH",
  lastName: "SHAD",
  displayName: "SHAHSHAD",
  handle: "@_shahshad___",
  instagramUrl: "https://www.instagram.com/_shahshad___/",
  niche: "MALAYALAM REELS",
  platform: "CONTENT CREATOR · CALICUT",
  location: "CALICUT, KERALA",
  year: "2026",
  availability: "OPEN FOR BRAND COLLABS",
  profileImage: "/assets/images/profile.jpg",
};

// ─── Hero ────────────────────────────────────────────────────────────────────
export const HERO_DATA = {
  label: "hey, i'm",
  intro:
    "Malayalam relatable reels 😂 — office life, day vlogs, treks & Calicut vibes. New reel every day 🎬",
  stats: [
    { value: "20.7K", label: "Followers" },
    { value: "13M", label: "Reel views · 90 days" },
    { value: "3.6M", label: "Viewers · 90 days" },
    { value: "7+", label: "Brand collabs" },
  ],
  stickyNotes: [
    { text: "NEW REEL EVERY DAY", color: "yellow" as const, tag: "CONSISTENCY" },
    { text: "CALICUT VIBES", color: "cyan" as const, tag: "HOME" },
    { text: "OFFICE · TREKS · VLOGS", color: "pink" as const, tag: "CONTENT" },
  ],
  footnote: "hit follow, it's free",
};

// ─── About ───────────────────────────────────────────────────────────────────
export const ABOUT_DATA = {
  eyebrow: "about me!",
  quote:
    "\"If it happened at the office, on a trek or with the gang, it's probably a reel by now.\"",
  paragraphs: [
    "I'm Shahshad, a content creator from Calicut making Malayalam relatable reels — the chaos of office life as a software developer, day vlogs, weekend treks, and the everyday moments with friends and family.",
    "I post a new reel every day. My audience comes for the comedy and stays because it feels like their own group chat — that's the kind of content I make for brands too: native, funny and made for Malayali audiences.",
  ],
  callout: "Last 90 days: 138 reels, 13M views and 737K shares — and still posting every day.",
  tags: [
    { label: "Relatable Reels", color: "bg-crayon-yellow" },
    { label: "Office Life", color: "bg-crayon-mint" },
    { label: "Day Vlogs", color: "bg-crayon-pinkSoft" },
    { label: "Travel & Treks", color: "bg-crayon-cyan" },
    { label: "Malayalam", color: "bg-crayon-orange" },
  ],
  principles: [
    {
      number: "01",
      title: "Hook in 3 seconds",
      body: "Every reel earns its first second. If it doesn't stop the scroll, it doesn't ship.",
    },
    {
      number: "02",
      title: "Relatable over perfect",
      body: "If my audience says \"this is literally me\", the reel did its job.",
    },
    {
      number: "03",
      title: "Every single day",
      body: "A new reel daily — consistency is how the community keeps growing.",
    },
  ],
  photos: [
    // PLACEHOLDER — replace with real behind-the-scenes photos
    { id: "PHOTO_01_SETUP", label: "SHOOT DAY / PHOTO 01", caption: "where the reels get made" },
    { id: "PHOTO_02_BTS", label: "ON THE TRAIL / PHOTO 02", caption: "weekend trek mode" },
  ],
  sticker: "✎ \"new reel every day 🎬\"",
};

// ─── What I create (content formats) ────────────────────────────────────────
export const CAPABILITIES_DATA: CapabilityItem[] = [
  {
    number: "01",
    title: "REELS",
    tagline: "Short-form video: trends, tutorials, storytelling & day-in-the-life",
    accentColor: "bg-crayon-yellow text-ink border-ink",
    rotation: "-rotate-1",
  },
  {
    number: "02",
    title: "CAROUSELS",
    tagline: "Swipeable posts: tips, guides & photo dumps people save",
    accentColor: "bg-crayon-mint text-ink border-ink",
    rotation: "rotate-2",
  },
  {
    number: "03",
    title: "STORIES",
    tagline: "Daily behind-the-scenes, polls, Q&As & link stickers",
    accentColor: "bg-crayon-pink text-white border-ink",
    rotation: "-rotate-2",
  },
  {
    number: "04",
    title: "UGC",
    tagline: "Product-focused content for brands to run on their own channels",
    accentColor: "bg-crayon-cyan text-ink border-ink",
    rotation: "rotate-1",
  },
];

// ─── Featured work (reels / posts / campaigns) ──────────────────────────────
// Real reels from @_shahshad___ — view counts as of Nov 2026. Thumbnails are
// poster-style: edit `poster` (colour, text, cut-out) per reel.
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "reel-pamb",
    projectNumber: "FEATURED 01",
    title: "BROO NINAK PAMB, KEERI NEH OKKE ISHTAANOO...",
    category: "REEL / RELATABLE COMEDY",
    date: "2026",
    shortDescription: "My most-watched reel so far — a relatable Malayalam comedy bit that crossed a million views.",
    cardTheme: "dark",
    rotation: "-rotate-1",
    tags: ["Comedy", "Relatable", "Viral"],
    metrics: [
      { label: "Views", value: "1.4M" },
      { label: "Format", value: "Reel" },
      { label: "Language", value: "Malayalam" },
    ],
    facts: [
      { label: "FORMAT", value: "Reel" },
      { label: "TYPE", value: "Organic" },
      { label: "VIEWS", value: "1.4M" },
      { label: "PLATFORM", value: "Instagram" },
    ],
    overview: "My most-watched reel so far — a relatable Malayalam comedy bit that crossed a million views.",
    problem: "One of those everyday conversations every Malayali has had at least once — made into a reel.",
    approach: "Car-seat selfie format, meme cut-ins and a sharp text hook so the joke lands in the first second.",
    process: ["Idea & hook", "Shoot", "Edit & audio", "Post & reply to comments"],
    result: "1.4M views — my biggest reel to date.",
    technologies: ["Instagram Reels", "Malayalam", "Trending audio"],
    link: "https://www.instagram.com/_shahshad___/reel/Db3vhoqy_ey/",
    poster: {
      color: "#1f4fd1",
      kicker: "1.4M views on",
      title: ["PAMB", "vs KEERI"],
      tagline: "Of course it went viral...",
      cutout: "/assets/cutouts/pamb.png",
      views: "1.4M",
    },
    imagePlaceholderId: "IMG_POST_01",
  },
  {
    id: "reel-anuv-pov",
    projectNumber: "FEATURED 02",
    title: "POV: ANUV JAIN CONCERT KAZHINJU VANNAVAN",
    category: "REEL / OFFICE LIFE",
    date: "2026",
    shortDescription: "The day after the Anuv Jain concert, back at the office desk — a POV every concert-goer felt.",
    cardTheme: "yellow",
    rotation: "rotate-1",
    tags: ["Office Life", "POV", "Trend"],
    metrics: [
      { label: "Views", value: "444K" },
      { label: "Format", value: "Reel" },
      { label: "Language", value: "Malayalam" },
    ],
    facts: [
      { label: "FORMAT", value: "Reel" },
      { label: "TYPE", value: "Organic" },
      { label: "VIEWS", value: "444K" },
      { label: "PLATFORM", value: "Instagram" },
    ],
    overview: "The day after the Anuv Jain concert, back at the office desk — a POV every concert-goer felt.",
    problem: "Riding the buzz around Anuv Jain's Kochi show with a relatable post-concert office moment.",
    approach: "Simple POV setup at the office, concert footage on the laptop and an instantly readable caption hook.",
    process: ["Idea & hook", "Shoot", "Edit & audio", "Post & reply to comments"],
    result: "444K views and a pinned favourite on the profile.",
    technologies: ["Instagram Reels", "Malayalam", "Trending audio"],
    link: "https://www.instagram.com/_shahshad___/reel/Df1wLJ5g7SG/",
    poster: {
      color: "#e6287a",
      kicker: "the day after the",
      title: ["ANUV JAIN", "CONCERT"],
      tagline: "...and straight back to office 💻",
      cutout: "/assets/cutouts/anuv.png",
      views: "444K",
    },
    imagePlaceholderId: "IMG_POST_02",
  },
  {
    id: "reel-office-sad",
    projectNumber: "FEATURED 03",
    title: "IF YOU SEE ME SAD...",
    category: "REEL / OFFICE LIFE",
    date: "2026",
    shortDescription: "An office-life reel every working Malayali related to — my second most-watched reel.",
    cardTheme: "white",
    rotation: "-rotate-1",
    tags: ["Office Life", "Relatable", "Viral"],
    metrics: [
      { label: "Views", value: "945K" },
      { label: "Format", value: "Reel" },
      { label: "Language", value: "Malayalam" },
    ],
    facts: [
      { label: "FORMAT", value: "Reel" },
      { label: "TYPE", value: "Organic" },
      { label: "VIEWS", value: "945K" },
      { label: "PLATFORM", value: "Instagram" },
    ],
    overview: "An office-life reel every working Malayali related to — my second most-watched reel.",
    problem: "The small, painfully relatable moments of a day at the office.",
    approach: "Straight-to-camera at the desk with ID tag on, a one-line text hook and perfect comic timing.",
    process: ["Idea & hook", "Shoot", "Edit & audio", "Post & reply to comments"],
    result: "945K views.",
    technologies: ["Instagram Reels", "Malayalam", "Office"],
    link: "https://www.instagram.com/_shahshad___/reel/DetFUPtSP0G/",
    poster: {
      color: "#6d28d9",
      kicker: "office life",
      title: ["IF YOU", "SEE ME SAD"],
      tagline: "Every Monday, honestly 🥲",
      cutout: "/assets/cutouts/office.png",
      views: "945K",
    },
    imagePlaceholderId: "IMG_POST_03",
  },
  {
    id: "reel-netravati",
    projectNumber: "FEATURED 04",
    title: "NETRAVATI TREK",
    category: "REEL / TRAVEL & TREKS",
    date: "2026",
    shortDescription: "A cinematic trek reel from the Netravati peak — big views, bigger views.",
    cardTheme: "mint",
    rotation: "rotate-2",
    tags: ["Travel", "Trek", "Cinematic"],
    metrics: [
      { label: "Views", value: "350K" },
      { label: "Format", value: "Reel" },
      { label: "Language", value: "Malayalam" },
    ],
    facts: [
      { label: "FORMAT", value: "Reel" },
      { label: "TYPE", value: "Organic" },
      { label: "VIEWS", value: "350K" },
      { label: "PLATFORM", value: "Instagram" },
    ],
    overview: "A cinematic trek reel from the Netravati peak — big views, bigger views.",
    problem: "Taking the audience along on a weekend trek to Netravati.",
    approach: "Wide landscape shots, smooth walking transitions and trending audio to match the vibe.",
    process: ["Idea & hook", "Shoot", "Edit & audio", "Post & reply to comments"],
    result: "350K views — my top travel reel.",
    technologies: ["Instagram Reels", "Travel", "Trending audio"],
    link: "https://www.instagram.com/_shahshad___/reel/De7mvniza3a/",
    poster: {
      color: "#0f8a4a",
      kicker: "weekend mode",
      title: ["NETRAVATI", "PEAK"],
      tagline: "Office on Friday. Mountains on Sunday.",
      cutout: "/assets/cutouts/netravati.png",
      views: "350K",
    },
    imagePlaceholderId: "IMG_POST_04",
  },
];

// ─── Brand collaborations ────────────────────────────────────────────────────
export const BRANDS_DATA: BrandItem[] = [
  { name: "SANFE", type: "WOMEN'S CARE", url: "https://sanfe.in/", logo: "/assets/brands/sanfe.png" },
  { name: "FLO MATTRESS", type: "SLEEP & HOME", url: "https://www.flomattress.com/", logo: "/assets/brands/flo.svg" },
  { name: "SKYFORD AVIATION", type: "AVIATION ACADEMY", url: "https://www.skyfordaviation.in/", logo: "/assets/brands/skyford.png" },
  { name: "FULVA", type: "SWEETS & GIFTING", url: "https://www.fulva.in/", logo: "/assets/brands/fulva.png" },
  { name: "SHOEDEN", type: "HOME · KERALA", url: "https://shoedenkerala.in/", logo: "/assets/brands/shoeden.webp" },
  { name: "BASE42", type: "STREETWEAR", url: "https://www.base42.in/", logo: "/assets/brands/base42.jpg" },
  { name: "PARFUM & CO", type: "FRAGRANCE", url: "https://parfumandcompany.com/", logo: "/assets/brands/parfum.png" },
];

// ─── Content series (recurring formats on your page) ────────────────────────
export const EXPERIMENTS_DATA: ExperimentItem[] = [
  {
    id: "series-01",
    number: "01",
    title: "DAY VLOGS",
    category: "A DAY IN MY LIFE",
    year: "ONGOING",
    note: "a normal day as a software developer",
    rotation: "-rotate-2",
    link: "https://www.instagram.com/_shahshad___/reel/Df6j4CJAYHv/",
    poster: {
      color: "#f06414",
      kicker: "a normal day as a",
      title: ["SOFTWARE", "DEVELOPER"],
      tagline: "Day vlogs from my 9 to 5",
      cutout: "/assets/cutouts/dayvlog.png",
    },
  },
  {
    id: "series-02",
    number: "02",
    title: "OFFICE LIFE",
    category: "RELATABLE WORK REELS",
    year: "ONGOING",
    note: "9 to 5, but make it funny",
    rotation: "rotate-1",
    link: "https://www.instagram.com/_shahshad___/reel/DeXg3gcTuJ8/",
    poster: {
      color: "#d62839",
      kicker: "send this to your",
      title: ["OFFICE", "BESTIE"],
      tagline: "Office life, but funnier",
      cutout: "/assets/cutouts/office-friend.png",
      views: "637K",
    },
  },
  {
    id: "series-03",
    number: "03",
    title: "TRAVEL & TREKS",
    category: "WEEKEND TRIPS & HIKES",
    year: "ONGOING",
    note: "netravati & beyond",
    rotation: "-rotate-1",
    link: "https://www.instagram.com/_shahshad___/reel/De9VS7JSX3n/",
    poster: {
      color: "#0e7490",
      kicker: "travel & treks",
      title: ["WITH THE", "GANG"],
      tagline: "Hills, trails & transitions",
      cutout: "/assets/cutouts/trek-gang.png",
      views: "83.3K",
    },
  },
  {
    id: "series-04",
    number: "04",
    title: "FRIENDS & FAMILY",
    category: "GANG, MOVIES & FITCHECKS",
    year: "ONGOING",
    note: "the usual suspects",
    rotation: "rotate-2",
    link: "https://www.instagram.com/_shahshad___/reel/DePCtGLS-RY/",
    poster: {
      color: "#1d4ed8",
      kicker: "fitcheck with",
      title: ["THE", "FAMILY"],
      tagline: "Friends & family, unfiltered",
      cutout: "/assets/cutouts/family.png",
      views: "108K",
    },
  },
];

// ─── Services / media kit ────────────────────────────────────────────────────
export const SKILLS_DATA: SkillCategory[] = [
  {
    categoryName: "SPONSORED CONTENT",
    accentColor: "border-ink bg-crayon-yellow",
    skills: ["Sponsored Reel", "Story set (3 frames)", "Carousel post", "Link-in-bio placement"],
  },
  {
    categoryName: "UGC PACKAGES",
    accentColor: "border-ink bg-crayon-mint",
    skills: ["Product demo video", "Unboxing", "Testimonial-style ad", "Raw footage + edits"],
  },
  {
    categoryName: "PARTNERSHIPS",
    accentColor: "border-ink bg-crayon-pinkSoft",
    skills: ["Brand ambassador", "Product launches", "Giveaways", "Event coverage"],
  },
  {
    categoryName: "AUDIENCE SNAPSHOT",
    accentColor: "border-ink bg-crayon-cyan",
    // PLACEHOLDER — fill in from Instagram Insights
    skills: ["Age 18–34: 83%", "62% men · 38% women", "Top cities: Tirur, Calicut, Kochi", "India 82.5% · UAE 4%"],
  },
];

// ─── Account insights (Instagram, 28 Aug – 26 Nov 2026) ─────────────────────
export const INSIGHTS_DATA = {
  period: "LAST 90 DAYS · 28 AUG – 26 NOV 2026",
  stats: [
    { value: "13M", label: "Reel views" },
    { value: "3.6M", label: "Unique viewers" },
    { value: "522K", label: "Likes" },
    { value: "737K", label: "Shares" },
    { value: "28K", label: "Saves" },
    { value: "9.3K", label: "Comments" },
    { value: "138", label: "Reels posted" },
    { value: "20.7K", label: "Followers" },
  ],
  ageRanges: [
    { label: "13–17", value: 4.1 },
    { label: "18–24", value: 46.8 },
    { label: "25–34", value: 36.3 },
    { label: "35–44", value: 9.3 },
    { label: "45+", value: 3.5 },
  ],
  gender: { men: 62.2, women: 37.8 },
  topCities: ["Tirur 11.7%", "Calicut 7.1%", "Kochi 6.4%", "Bengaluru 5.9%", "Chennai 4.7%"],
  topCountries: ["India 82.5%", "UAE 4.0%", "Bangladesh 2.2%", "Pakistan 2.1%", "Saudi Arabia 1.2%"],
};

// ─── Contact ─────────────────────────────────────────────────────────────────
export const CONTACT_DATA = {
  eyebrow: "LET'S COLLAB",
  heading: "Got a brand, a product, or an idea we should make together?",
  body: "Send over a short brief — product, timeline and deliverables — and I'll get back with ideas and my media kit. DMs on Instagram work too.",
  email: "shahshadak75@gmail.com",
  location: "CALICUT, KERALA (IST)",
  availability: "OPEN FOR BRAND COLLABS",
  socials: [
    { name: "INSTAGRAM", url: "https://www.instagram.com/_shahshad___/" },
    { name: "REELS", url: "https://www.instagram.com/_shahshad___/reels/" },
    { name: "EMAIL", url: "mailto:shahshadak75@gmail.com" },
  ],
};
