/**
 * All site copy lives here so it can be edited without touching layout code.
 * Keep every claim true: real numbers, real quotes, real clients.
 * Work under NDA never goes on public pages. It is shown privately on calls.
 */

export const brand = {
  promise: "Be the expert people trust before the first call.",
  oneLiner: "Personal-brand partner for coaches, consultants & experts",
};

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const homeHero = {
  eyebrow: "Personal-brand partner for coaches & experts",
  headlineStart: "Be the expert people trust",
  headlineAccent: "before the first call.",
  description:
    "Strategy, content calendar, hooks and scripts, directed shoots, editing and posting: your whole personal brand, run for you. You show up on camera twice a month. We turn it into content built to bring in DMs and booked calls.",
};

export const stats = [
  { value: "50+", label: "Clients served", note: "US, UK, Nepal & beyond" },
  { value: "4.9★", label: "Average rating", note: "Across 50 client reviews" },
  { value: "3+", label: "Years in content", note: "Strategy, scripting, editing" },
  { value: "Weekly", label: "Broadcast show", note: "Assistant director, Kantipur Max" },
];

export const clients = [
  { name: "Compass Wealth Management", logo: "/image/compass-wealth-management.webp", href: "https://www.compasswm.net/" },
  { name: "Kantipur Media Group", logo: "/image/kantipur-media-group.webp", href: "https://kmg.com.np/" },
  { name: "Uptrendly Media", logo: "/image/uptrendly-media.webp", href: "https://www.uptrendly.com/" },
  { name: "CG Communications", logo: "/image/cg-communications.webp", href: "https://cgnet.com.np/" },
  { name: "Monaco Pool", logo: "/image/monaco-pool.webp", href: "https://monacopool.com/" },
  { name: "Huskey Turf Solutions", logo: "/image/huskey-turf-solutions.webp", href: "https://www.huskeyturf.com/" },
  { name: "Paper Son Coffee", logo: "/image/paper-son-coffee.webp", href: "https://papersoncoffee.com/" },
  { name: "Snap Clean", logo: "/image/snap-clean.webp", href: "https://snapcleanhome.com/" },
];

/* ------------------------------------------------------------------ */
/* Audience                                                            */
/* ------------------------------------------------------------------ */

export interface Audience {
  slug: "coaches";
  name: string;
  color: string;
  eyebrow: string;
  headlineStart: string;
  headlineAccent: string;
  description: string;
  problemsTitle: string;
  problemsAccent: string;
  problems: { quote: string; body: string }[];
  outcomesTitle: string;
  outcomes: { label: string; title: string; body: string }[];
  testimonialIds: string[];
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaAccent: string;
}

export const coaches: Audience = {
  slug: "coaches",
  name: "Coaches & experts",
  color: "#F5B731",
  eyebrow: "For coaches, consultants & experts",
  headlineStart: "Your clients buy you.",
  headlineAccent: "Let them meet you first.",
  description:
    "People hire a coach they already feel they know. We plan, script, direct, edit and post your content, so the right people see you every week and arrive at the call already trusting you.",
  problemsTitle: "You're great in the room.",
  problemsAccent: "Online, you're invisible.",
  problems: [
    {
      quote: "I post, but nothing turns into clients.",
      body: "Random tips get likes from other coaches, not DMs from buyers. Content needs a plan that walks a stranger from first view to booked call.",
    },
    {
      quote: "I sound like every other coach.",
      body: "Same tips, same hooks, same stock B-roll. Your story, your opinions and your results are what make you memorable, and they're usually missing.",
    },
    {
      quote: "I don't have time to plan, edit and post.",
      body: "You should be coaching, not editing at midnight. So content happens in bursts, then stops, and the algorithm forgets you.",
    },
  ],
  outcomesTitle: "What a well-run personal brand does for your business.",
  outcomes: [
    { label: "Leads", title: "Inbound DMs", body: "Content built to start conversations with the right people, not just collect likes." },
    { label: "Calls", title: "Warmer sales calls", body: "Prospects have watched you for weeks. The call starts at trust, not at introductions." },
    { label: "Authority", title: "Own your niche", body: "A clear point of view, repeated consistently, makes you the obvious choice in your space." },
    { label: "Launches", title: "An audience ready to buy", body: "When you open a program or cohort, people are already listening." },
  ],
  testimonialIds: ["5", "6", "1"],
  faqs: [
    {
      question: "What will I actually have to do?",
      answer:
        "Two directed shoots a month, about 45 minutes each, filmed on your phone or webcam. I send the scripts beforehand and direct you live over a video call. Then about 15 minutes to approve the month's posts. Everything else is on us.",
    },
    {
      question: "I'm awkward on camera. Will this work?",
      answer:
        "Yes. Most coaches are at first. Directing you is part of the job: I'll coach your delivery, keep takes short and pick the moments where you sound most like yourself.",
    },
    {
      question: "Do you write the content or do I?",
      answer:
        "I do. Every month starts with a strategy call where I pull out your stories, opinions and client wins. I turn those into a content calendar, hooks and scripts in your voice. You review and adjust before we shoot.",
    },
    {
      question: "Which platforms do you cover?",
      answer:
        "Instagram, LinkedIn, TikTok and YouTube Shorts. We pick the one or two where your buyers actually spend time, rather than spreading thin everywhere.",
    },
    {
      question: "Will this get me clients?",
      answer:
        "I won't promise sales. Nobody honest can, because your offer and sales process matter too. I'll promise a consistent, strategic presence, and we'll track what leads to sales: reach, profile visits, DMs and booked calls, reviewed every month.",
    },
  ],
  ctaTitle: "Show up every week",
  ctaAccent: "without running a content team.",
};

/** Kept as a map so more audiences can be added later. */
export const audiences = { coaches };

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const process = [
  {
    step: "01",
    phase: "Strategy",
    color: "#F5B731",
    time: "Week 1",
    title: "Strategy & content calendar",
    body: "A monthly call to pull out your stories, opinions and client wins. I turn them into content pillars, a calendar and hooks written for your buyers.",
  },
  {
    step: "02",
    phase: "Direct",
    color: "#3DDC97",
    time: "2 × 45 min",
    title: "Scripts & directed shoots",
    body: "You get scripts before each shoot. I direct you live over a video call while you film on your phone: delivery, framing, retakes.",
  },
  {
    step: "03",
    phase: "Produce",
    color: "#FF4F9A",
    time: "Ongoing",
    title: "Edit, approve, publish",
    body: "Edited with captions and your branding, sent for your approval, then posted on schedule with written captions. Nothing goes live without your OK.",
  },
  {
    step: "04",
    phase: "Grow",
    color: "#FF5A1F",
    time: "Monthly",
    title: "Review & improve",
    body: "A plain-English report on reach, followers, profile visits and DMs, plus what we'll double down on and drop next month.",
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const included = [
  "Monthly strategy call and content pillars",
  "Content calendar planned a month ahead",
  "Hooks and scripts written in your voice",
  "2 directed shoots a month over video call",
  "12–16 edited posts (short-form video + carousels)",
  "Captions and post copy for every post",
  "Scheduling to Instagram, LinkedIn, TikTok or YouTube",
  "Monthly growth report and next-month plan",
];

/** Public pricing. Change the numbers here and they update everywhere, including search data. */
export const pricing = {
  pilot: 700,
  foundingFrom: 1200,
  currency: "USD",
  foundingSpots: 3,
};

export const offers = [
  {
    id: "audit",
    tag: "Start here",
    name: "Free brand audit",
    price: "Free",
    priceNote: "No call needed",
    summary:
      "Send your Instagram, LinkedIn or YouTube. I'll review your profile and recent posts and send back a short video walkthrough: what's working, what's costing you clients, and 5 hooks you can use this week.",
    points: ["Personal video walkthrough", "3 fixes + 5 hooks", "Back within 3 business days"],
    cta: { label: "Get my free audit", href: "/contact?type=audit" },
    highlight: false,
  },
  {
    id: "pilot",
    tag: "Low-risk start",
    name: "14-day pilot sprint",
    price: "$700",
    priceNote: "One-time · credited to your first month",
    summary:
      "Two weeks to see the system working on your account before committing to a month. If you continue, the full $700 comes off your first month.",
    points: [
      "Kickoff strategy call + profile audit",
      "Content pillars + 2-week calendar",
      "6 hooks & scripts in your voice",
      "1 directed shoot",
      "4–6 edited posts, published",
      "Results review call",
    ],
    cta: { label: "Start a pilot", href: "/contact" },
    highlight: true,
  },
  {
    id: "growth",
    tag: "Founding rate · 3 spots",
    name: "Personal Brand Growth System",
    price: "from $1,200",
    priceNote: "per month · month-to-month",
    summary:
      "The full monthly system: strategy, calendar, scripts, 2 directed shoots, editing, posting and reporting. The founding rate is for my first three US clients, in exchange for a case study once we see results.",
    points: ["Strategy to publishing", "12–16 posts a month", "Monthly growth review", "Cancel with 30 days' notice"],
    cta: { label: "Book a call", href: "/contact" },
    highlight: false,
  },
  {
    id: "launch",
    tag: "Add-on",
    name: "Launch campaign",
    price: "Quoted",
    priceNote: "Per launch",
    summary:
      "Opening a program, cohort or new offer? A focused content run around the launch: story-led teaser series, a launch video and daily posts through the open cart.",
    points: ["Launch content plan", "Teaser & launch videos", "Open-cart daily posts"],
    cta: { label: "Plan a launch", href: "/contact" },
    highlight: false,
  },
];

export const comparison = {
  columns: ["Video editor", "Content VA / freelancer", "erson.studio"],
  rows: [
    { label: "Plans your content strategy", values: ["No", "Rarely", "Yes, every month"] },
    { label: "Writes hooks & scripts", values: ["No", "Sometimes", "Yes, in your voice"] },
    { label: "Directs you on camera", values: ["No", "No", "Yes, every shoot"] },
    { label: "Edits, posts & reports", values: ["Edits only", "Posts only", "All three"] },
    { label: "Your time per month", values: ["Hours of briefing", "Hours of managing", "About 2 hours"] },
    { label: "Accountable for growth", values: ["No", "No", "Yes, reviewed monthly"] },
  ],
};

export const fit = {
  yes: [
    "Coaches, consultants and experts who sell their own expertise",
    "You have a proven offer and want more of the right people to see it",
    "You can give 2 hours a month on camera",
    "You want a long-term brand, not one viral video",
  ],
  no: [
    "Looking for the cheapest per-video price",
    "Want AI avatars or fully automated content",
    "Don't have an offer to sell yet",
    "Expect guaranteed sales in the first month",
  ],
};

export const pricingNote =
  "Start with a free audit or a $700 two-week pilot. Founding clients get the full monthly system from $1,200/month. Exact pricing depends on platforms and volume.";

/* ------------------------------------------------------------------ */
/* Case highlights (public only)                                       */
/* ------------------------------------------------------------------ */

export const caseHighlights = [
  {
    id: "football-central",
    tag: "Broadcast · Assistant director",
    color: "#FF5A1F",
    client: "Football Central · Kantipur Max HD",
    title: "A weekly sports talk show, from shoot to short-form",
    problem: "Long studio debates needed to work on TV and as short clips people share on TikTok and YouTube.",
    work: "As video editor and assistant director, I help shape each episode on set, then cut the strongest debate moments into vertical clips.",
    metrics: [
      { value: "Weekly", label: "Episodes" },
      { value: "TV + TikTok", label: "Platforms" },
      { value: "AD + Edit", label: "My role" },
    ],
    href: "/work",
  },
  {
    id: "compass",
    tag: "Executive video · Finance",
    color: "#3DDC97",
    client: "Compass Wealth Management",
    title: "Expert-led video for a US wealth firm",
    problem: "The firm's CFO and CFP needed video that felt calm, clear and credible to high-trust clients.",
    work: "Clean edits with restrained motion, clear takeaways and captions, packaged for professional platforms.",
    metrics: [
      { value: "CFO + CFP", label: "On camera" },
      { value: "Repeat", label: "Projects" },
    ],
    href: "/work",
  },
];

/**
 * Proof you'll add later. Each section stays hidden on the site until it has content.
 *  - auditExample: YouTube ID of a recorded example brand audit (e.g. "dQw4w9WgXcQ")
 *  - verticalSamples: short vertical coach-style videos (YouTube Shorts IDs)
 *  - fiverrReviewImage: path to a screenshot in /public, e.g. "/image/fiverr-coach-review.png"
 */
export const proofSlots = {
  auditExample: { youtubeId: "", title: "Example brand audit: how I'd fix a coach's profile" },
  verticalSamples: [] as { youtubeId: string; title: string }[],
  fiverrReviewImage: "",
};

export const buildInPublic = {
  title: "I'm building my own brand in public",
  body:
    "The same system I run for clients, applied to my own LinkedIn: weekly videos on personal branding, hooks and what's working. Follow along and judge the method on a live account.",
  linkedin: "https://www.linkedin.com/in/ersoneditz/",
};

/** Shown publicly as a teaser; the details are only shared live on calls. */
export const privateCases = [
  { label: "Personal brand", line: "A creator built from zero" },
  { label: "Consumer brand", line: "A short-form launch campaign" },
  { label: "Media pages", line: "TikTok & Facebook page growth" },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  name: "Erson",
  role: "Founder & brand content strategist",
  intro:
    "I'm Erson, the person behind erson.studio. I'm a brand content strategist: for 3+ years I've planned, scripted, directed and edited content for coaches, founders, brands and media teams.",
  story: [
    "I started as an editor on Fiverr, cutting videos for small businesses and creators in the US. 50 reviews later, the work had moved well past editing: deciding what to post, writing hooks, directing people on camera and growing pages.",
    "Today I also work in-house at one of Nepal's largest media houses, where I'm video editor and assistant director on Football Central, a weekly sports show on Kantipur Max HD, and help grow the network's TikTok and Facebook pages. Some of my best results are under NDA, so I share those privately on calls.",
    "erson.studio exists for coaches and experts who know they should be visible but can't run a content team. Small and founder-led on purpose: every account is led by me. I'm also building my own personal brand on LinkedIn, in public, with the same system I use for clients.",
  ],
  principles: [
    { title: "You work with me", body: "No account managers or hand-offs. The person on your call writes and directs your content." },
    { title: "Human-led", body: "AI helps with busywork. Your ideas, voice and face stay human. No avatars, no auto-generated posts." },
    { title: "Approval first", body: "Nothing posts until you've signed off on it." },
    { title: "Straight answers", body: "No promised sales. A monthly report that says what's working, what isn't and what changes." },
  ],
  facts: [
    { label: "Studio", value: "Kathmandu, Nepal" },
    { label: "Works with", value: "US · UK · CA · AU" },
    { label: "Overlap", value: "US mornings & evenings, UK afternoons" },
    { label: "Platforms", value: "Instagram · LinkedIn · TikTok · YouTube" },
  ],
  introVideoId: "sVFVOE4M8Hs",
};

/* ------------------------------------------------------------------ */
/* Quick answers (answer-first copy for search engines & AI assistants) */
/* ------------------------------------------------------------------ */

export const quickAnswers = [
  {
    question: "What does erson.studio do?",
    answer:
      "erson.studio runs personal brands for coaches, consultants and experts. It plans the strategy and content calendar, writes hooks and scripts, directs the client's shoots remotely, edits, posts and reports on growth every month.",
  },
  {
    question: "Who is it for?",
    answer:
      "Coaches, consultants and experts in the US, UK, Canada and Australia who sell their own expertise, already have an offer, and want consistent content on Instagram, LinkedIn, TikTok or YouTube without running a content team.",
  },
  {
    question: "How much does it cost?",
    answer:
      "The brand audit is free. A 14-day pilot sprint is $700, credited to the first month. The full Personal Brand Growth System starts at $1,200 per month for founding clients.",
  },
  {
    question: "How does it work remotely?",
    answer:
      "Clients film on their phone or webcam while Erson directs them live over a video call, about two hours a month in total. Strategy, writing, editing and posting happen asynchronously from Kathmandu, Nepal.",
  },
];

/* ------------------------------------------------------------------ */
/* General FAQ                                                         */
/* ------------------------------------------------------------------ */

export const faqs = [
  {
    question: "How much of my time does this take?",
    answer:
      "About two hours a month: two directed shoots of around 45 minutes, plus a quick review of the month's posts. Strategy, writing, editing and posting are on us.",
  },
  {
    question: "How much does it cost?",
    answer:
      "The brand audit is free. The 14-day pilot sprint is $700, credited to your first month if you continue. The full Personal Brand Growth System starts at $1,200/month for founding clients (my first three US clients), depending on platforms and volume.",
  },
  {
    question: "Who owns the content?",
    answer: "You do. Every script, video, caption and raw file is yours to keep, even if you stop working with us.",
  },
  {
    question: "Do you use AI?",
    answer:
      "For busywork like transcripts, rough captions and research, yes. Strategy, hooks, scripts, directing and editing decisions are made by a person. We never generate your face or voice.",
  },
  {
    question: "You're based in Nepal. How does that work across time zones?",
    answer:
      "Shoots and calls happen in your morning or evening. Everything else runs async through a shared folder and Slack or WhatsApp, so the work moves forward while you sleep.",
  },
  {
    question: "Can I see more results?",
    answer:
      "Yes. Some of my strongest work is under NDA, so it isn't on this site. On a call I'll walk you through the real numbers and what I did.",
  },
  {
    question: "What happens if I want to stop?",
    answer: "Give 30 days' notice. You keep everything we've made, plus your content calendar and scripts.",
  },
];
