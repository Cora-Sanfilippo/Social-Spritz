/**
 * Social Spritz — single content hub.
 *
 * Honesty rules carried over from the design system: no invented metrics,
 * no fabricated testimonials, no named reviewers. Credibility here comes
 * from the real roster and the real work — every image in /work is an
 * actual deliverable from the portfolio.
 */

export const BRAND = {
  name: "Social Spritz",
  tagline: "A boutique social & content studio in Atlanta.",
  city: "Atlanta, Georgia",
  est: "2024",
  email: "sanfilippo.cora@gmail.com",
  tiktok: "https://www.tiktok.com/@cora_sanfilippo",
  linkedin: "https://www.linkedin.com/company/social-spritz-media",
};

export const NAV = [
  { label: "The Work", href: "/work" },
  { label: "The Menu", href: "/services" },
  { label: "The Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
];

/* --------------------------------------------------------------- services
   Tiers wear short, memorable names — not literal service-tier jargon. No
   public pricing, so the menu sells the shape of the engagement, not a
   number. */

export const MENU = [
  {
    name: "The Spritz",
    kind: "Social media management",
    pour: "The signature. Always fresh, never quiet.",
    body: "Full-service management of your channels — strategy, content calendar, posting, captions, community replies, and a monthly read on what worked. You stay open; your feed stays alive.",
    notes: ["Content calendar", "Posting & scheduling", "Captions & community", "Monthly recap"],
  },
  {
    name: "The Spotlight",
    kind: "Content creation",
    pour: "Strong, clean, and dressed to be seen.",
    body: "Shoot days and edit weeks. Photo, short-form video, reels, stories, and the graphics between them — produced in your voice and sized for every platform you live on.",
    notes: ["Photo & reels", "Story sets", "Graphic design", "Photo editing"],
  },
  {
    name: "The Blueprint",
    kind: "Brand & web",
    pour: "The structural layer. It lifts everything else.",
    body: "Brand strategy, copywriting, and websites that hold the whole look together — from voice guidelines to a site you can actually maintain after launch.",
    notes: ["Brand strategy", "Copywriting", "Web design", "Site maintenance"],
  },
  {
    name: "Build Your Own Blend",
    kind: "Custom engagements",
    pour: "Tell us the occasion. We'll build the mix.",
    body: "Every business runs differently. Combine management with a launch sprint, add a shoot day, fold in a website refresh — built around what your season actually needs.",
    notes: ["Launch sprints", "Shoot days", "Audits & strategy", "Anything above, combined"],
  },
];

export const SERVICES_FLAT = [
  "Social media management",
  "Content creation",
  "Short-form video",
  "Photography",
  "Brand strategy",
  "Copywriting",
  "Web design",
  "Photo editing",
];

/* ------------------------------------------------------------------- work
   One chapter per client. Themes are measured: ink/muted pass 4.5:1 body
   on their wash; accents are label/large-type only. */

export type WorkImage = { src: string; alt: string; ratio: string };

export type SpotGame = {
  prompt: string;
  find: WorkImage;
  solved: WorkImage;
  caption: string;
};

export type Chapter = {
  slug: string;
  client: string;
  field: string;
  place: string;
  story: string;
  theme: {
    wash: string;
    ink: string;
    muted: string;
    accent: string;
  };
  images: WorkImage[];
  video?: string;
  wide?: WorkImage;
  spotGame?: SpotGame;
};

export const CHAPTERS: Chapter[] = [
  {
    slug: "big-green-egg",
    client: "Big Green Egg",
    field: "Social content",
    place: "National brand · Atlanta HQ",
    story:
      "The kamado grill with a cult following and a TIME World's Best Brands 2025 nod. Launch posts, holiday moments, and story sets that keep a national audience of Eggheads fed.",
    theme: { wash: "#eef1e6", ink: "#1c2a18", muted: "#43573c", accent: "#31512c" },
    images: [
      { src: "/work/bge/time.jpg", alt: "Big Green Egg story graphic celebrating TIME's World's Best Brands of 2025", ratio: "9 / 16" },
      { src: "/work/bge/fire-starters.jpg", alt: "Fire Starters product launch graphic", ratio: "9 / 16" },
      { src: "/work/bge/xl-launch.jpg", alt: "XL grill launch announcement", ratio: "9 / 16" },
      { src: "/work/bge/wing-day.jpg", alt: "National Chicken Wing Day post", ratio: "9 / 16" },
    ],
    video: "/work/bge/reel.mp4",
    spotGame: {
      prompt: "An Egg is hiding in this crowd. A few, actually.",
      find: {
        src: "/work/bge/easter-hunt-find.jpg",
        alt: "Festival crowd photo with small Big Green Egg icons hidden throughout for a spot-the-Egg game",
        ratio: "4 / 5",
      },
      solved: {
        src: "/work/bge/easter-hunt-solved.jpg",
        alt: "Same festival photo with every hidden Big Green Egg icon circled",
        ratio: "4 / 5",
      },
      caption: "Easter week scavenger hunt — tap to check your eye",
    },
  },
  {
    slug: "dues-by-ej",
    client: "DUES by EJ",
    field: "Social content & campaigns",
    place: "Medical apparel",
    story:
      "Scrubs designed for the people doing the rounds. Educational carousels, founder quote graphics, and product features that speak to med students and clinicians alike.",
    theme: { wash: "#f1efe8", ink: "#232419", muted: "#54584a", accent: "#5c644a" },
    images: [
      { src: "/work/dues/med-students.jpg", alt: "Must-haves for med students product grid", ratio: "4 / 5" },
      { src: "/work/dues/jackie-quote.jpg", alt: "Dr. Jackie quote graphic", ratio: "4 / 5" },
      { src: "/work/dues/mammograms.jpg", alt: "Who should get mammograms — health education graphic", ratio: "4 / 5" },
      { src: "/work/dues/style-9-5.jpg", alt: "How to style scrubs 9 to 5", ratio: "4 / 5" },
    ],
    video: "/work/dues/reel.mp4",
  },
  {
    slug: "weekender",
    client: "Weekender",
    field: "Brand & social",
    place: "Luxury vacation rentals · St. Petersburg, FL",
    story:
      "Modern luxury rentals with a coastal calendar. A full brand story system — powder blues, butter creams, navy serif — carried through event posts, brand storytelling, and neighborhood guides.",
    theme: { wash: "#fae1bf", ink: "#091f5c", muted: "#31437c", accent: "#2144a6" },
    images: [
      { src: "/work/weekender/brand-story.jpg", alt: "Weekender brand story board with palette and typography", ratio: "3 / 5" },
      { src: "/work/weekender/sunset-yoga.jpg", alt: "Sunset yoga event post", ratio: "4 / 5" },
      { src: "/work/weekender/run-fest.jpg", alt: "St. Pete Run Fest weekend post", ratio: "4 / 5" },
      { src: "/work/weekender/morning-shoppe.jpg", alt: "Saturday Morning Shoppe event post", ratio: "4 / 5" },
    ],
  },
  {
    slug: "rhys",
    client: "Red Hot Yoga",
    field: "Social content",
    place: "Yoga studio · Smyrna, GA",
    story:
      "A heated studio with a loyal mat-to-mat community. Class spotlights, schedule drops, and wellness education in the studio's signature heat-wave reds.",
    theme: { wash: "#fdeade", ink: "#511408", muted: "#8a3a22", accent: "#a4321f" },
    images: [
      { src: "/work/rhys/slow-flow.jpg", alt: "Slow Flow Yoga class spotlight over studio photography", ratio: "9 / 16" },
      { src: "/work/rhys/happiness.jpg", alt: "Yoga and your happiness education post", ratio: "9 / 16" },
      { src: "/work/rhys/spotlight.jpg", alt: "Class spotlight graphic", ratio: "9 / 16" },
      { src: "/work/rhys/benefits.jpg", alt: "Benefits of hot yoga graphic", ratio: "9 / 16" },
    ],
  },
  {
    slug: "base",
    client: "BASE",
    field: "Social content",
    place: "Self-care & skin studio",
    story:
      "Where self-care meets style. Soft-focus product stories, treatment explainers, and true-or-false series that make skincare feel like a ritual instead of a routine.",
    theme: { wash: "#f3ecf5", ink: "#2a2233", muted: "#5c5168", accent: "#7d5c96" },
    images: [
      { src: "/work/base/self-care.jpg", alt: "Where self-care meets style brand post", ratio: "4 / 5" },
      { src: "/work/base/glowing-skin.jpg", alt: "Glowing skin loading treatment post", ratio: "4 / 5" },
      { src: "/work/base/true-false.jpg", alt: "Skincare true or false series graphic", ratio: "4 / 5" },
      { src: "/work/base/bottles.jpg", alt: "Product bottle photography post", ratio: "4 / 5" },
    ],
  },
  {
    slug: "global-sfx",
    client: "Global Special Effects",
    field: "Social content",
    place: "Special effects production",
    story:
      "The team that makes it snow indoors. Behind-the-scenes reels and trust-badge storytelling for effects rigs seen at stadiums, parks, and film sets.",
    theme: { wash: "#171b22", ink: "#f2f0ea", muted: "#aeb4bf", accent: "#8fd6c6" },
    images: [
      { src: "/work/global/trusted.jpg", alt: "Trusted-by post for Global Special Effects", ratio: "3 / 4" },
      { src: "/work/global/sfx-life.jpg", alt: "How special effects come to life explainer", ratio: "3 / 4" },
      { src: "/work/global/32.jpg", alt: "Special effects content graphic", ratio: "3 / 4" },
      { src: "/work/global/52.jpg", alt: "Special effects content graphic", ratio: "3 / 4" },
    ],
    video: "/work/global/reel.mp4",
  },
  {
    slug: "afa",
    client: "Atlanta First Agency",
    field: "Editorial & social",
    place: "Talent agency · Atlanta",
    story:
      "Editorial zines and campaign imagery for a city talent agency — magazine covers, model features, and type-led layouts that read like a fashion monthly.",
    theme: { wash: "#edeae3", ink: "#191919", muted: "#4c4a45", accent: "#77726a" },
    images: [
      { src: "/work/afa/cal-dreaming.jpg", alt: "California Dreaming zine cover for Atlanta First Agency", ratio: "8 / 10" },
      { src: "/work/afa/2.jpg", alt: "Editorial layout spread", ratio: "8 / 10" },
      { src: "/work/afa/destiny.jpg", alt: "Model feature editorial graphic", ratio: "8 / 10" },
      { src: "/work/afa/3.jpg", alt: "Editorial layout spread", ratio: "8 / 10" },
    ],
  },
  {
    slug: "weekly-spread",
    client: "The Weekly Spread",
    field: "Web design & brand",
    place: "Weekly meal service",
    story:
      "Fridge full, stress gone. A full website build for a weekly meal service — scalloped awning, collaged produce, and a menu that changes every week without breaking the layout.",
    theme: { wash: "#f3f1e2", ink: "#3a3d14", muted: "#5c6030", accent: "#6b701f" },
    images: [
      { src: "/work/weekly-spread/site-1.jpg", alt: "Weekly Spread website page", ratio: "16 / 10" },
      { src: "/work/weekly-spread/site-2.jpg", alt: "Weekly Spread website page", ratio: "16 / 10" },
    ],
    wide: { src: "/work/weekly-spread/homepage.jpg", alt: "The Weekly Spread homepage — fridge full, stress gone", ratio: "2 / 1" },
  },
];

export const CLIENT_NAMES = CHAPTERS.map((c) => c.client);

/* ---------------------------------------------------------------- process */

export const PROCESS = [
  {
    step: "01",
    name: "The consult",
    body: "A real conversation about your business — where you are, what's stalled, and what showing up well would actually change.",
  },
  {
    step: "02",
    name: "The recipe",
    body: "Strategy before content. Voice, pillars, cadence, and a calendar you can see — agreed on before anything goes live.",
  },
  {
    step: "03",
    name: "The launch",
    body: "Content goes live. Shoots happen, captions ship, stories run — while you run the business.",
  },
  {
    step: "04",
    name: "The recap",
    body: "A monthly look at what worked and what's next. Keep what lands, adjust what doesn't, raise the bar.",
  },
];

/* ----------------------------------------------------------------- studio */

export const ETHOS = [
  {
    title: "Not one-size-fits-all",
    body: "Every engagement starts from zero assumptions. Your brand gets its own voice, its own calendar, its own look — nothing recycled from the last client.",
  },
  {
    title: "Taken personally",
    body: "A boutique studio takes on your business as if it were its own — because at this size, every client is the portfolio.",
  },
  {
    title: "Built from retail up",
    body: "The studio's roots are in running an online boutique — branding, e-commerce, and social learned by doing it, then sharpened across retail, fitness, and staffing marketing.",
  },
];
