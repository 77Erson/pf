export type WorkGroup = "Personal brand" | "Finance" | "Brand & ads" | "Broadcast" | "Vlog";

export interface Project {
  id: string;
  title: string;
  /** Short label shown on the card, e.g. "Finance · Long-form" */
  label: string;
  group: WorkGroup;
  description: string;
  client?: string;
  tags: string[];
  featured: boolean;
  youtubeId: string;
  year: string;
}

export const workGroups: WorkGroup[] = ["Personal brand", "Finance", "Brand & ads", "Broadcast", "Vlog"];

export const projects: Project[] = [
  {
    id: "personal-brand-client",
    title: "Personal-brand episode",
    label: "Personal brand · Long-form",
    group: "Personal brand",
    description:
      "Ongoing content for a client building his personal brand: a clear message, a thumbnail that earns the click, and pacing that holds attention.",
    tags: ["Personal brand", "YouTube", "Packaging"],
    featured: true,
    youtubeId: "lAhSybVsL1A",
    year: "2025",
  },
  {
    id: "finance-long-form",
    title: "10 money mistakes: finance long-form",
    label: "Finance · Long-form",
    group: "Finance",
    client: "Finance With Yudhvir",
    description:
      "A finance creator's YouTube episode: complex money topics made easy to follow, with on-screen graphics and a structure that keeps viewers to the end.",
    tags: ["Finance", "YouTube", "Education"],
    featured: true,
    youtubeId: "Fjh1Zp9kQIg",
    year: "2025",
  },
  {
    id: "football-central",
    title: "Football Central: weekly sports show",
    label: "Broadcast · Video editor & assistant director",
    group: "Broadcast",
    client: "Kantipur Max HD",
    description:
      "Weekly football talk show on Kantipur Max HD. I work as video editor and assistant director: shaping each episode and cutting the debates into short clips for TikTok and YouTube.",
    tags: ["Broadcast", "Assistant director", "Short-form"],
    featured: true,
    youtubeId: "miZwkTt-Y1g",
    year: "2026",
  },
  {
    id: "snap-clean-vsl",
    title: "Snap Clean video sales letter",
    label: "VSL · Home services",
    group: "Brand & ads",
    client: "Snap Clean",
    description:
      "A problem-first video sales letter for a US cleaning brand: hook on a real frustration, explain the fix, and lead to the offer.",
    tags: ["VSL", "Direct response", "Brand"],
    featured: true,
    youtubeId: "1k20_mvIm04",
    year: "2025",
  },
  {
    id: "finance-documentary",
    title: "How the Rothschilds got so big",
    label: "Finance · Documentary",
    group: "Finance",
    client: "Business Chronicles",
    description:
      "A finance documentary on the rise of the Rothschild family: research-led storytelling, archival visuals and a narrative built to hold a long watch.",
    tags: ["Finance", "Documentary", "Storytelling"],
    featured: true,
    youtubeId: "wLpLqsPxye4",
    year: "2024",
  },
  {
    id: "founder-podcast",
    title: "Founder podcast episode",
    label: "Personal brand · Podcast",
    group: "Personal brand",
    client: "James Xander Podcast",
    description:
      "A founder's podcast on peace, mindfulness and inner work: multi-camera edit, chapters and moments ready to repurpose for short-form.",
    tags: ["Podcast", "Founder", "Long-form"],
    featured: true,
    youtubeId: "Rxw-zkhT6ro",
    year: "2024",
  },
  {
    id: "spec-commercial",
    title: "Embrace Greatness: spec ad",
    label: "Brand · Spec commercial",
    group: "Brand & ads",
    description:
      "A self-initiated sports spec ad: beat-matched cuts, motion graphics and a single emotional idea. One of my first pieces, and the one that brought in my first clients.",
    tags: ["Commercial", "Motion graphics", "Spec"],
    featured: true,
    youtubeId: "K3BtY2aKVrc",
    year: "2024",
  },
  {
    id: "vlog",
    title: "Travel vlog edit",
    label: "Vlog · YouTube",
    group: "Vlog",
    description: "Fast, personality-led YouTube editing focused on pacing and audience retention.",
    tags: ["YouTube", "Vlog", "Retention"],
    featured: true,
    youtubeId: "t8JJQthss-Y",
    year: "2024",
  },
  {
    id: "talking-head-sample",
    title: "Talking-head sample",
    label: "Sample · Talking head",
    group: "Personal brand",
    description: "A sample edit showing the talking-head style: tight cuts, clean captions and sound, no wasted seconds.",
    tags: ["Talking head", "Sample", "Captions"],
    featured: true,
    youtubeId: "IURtLzBfp4s",
    year: "2024",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
