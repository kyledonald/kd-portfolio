export const SITE = {
  name: "Kyle Donald",
  title: "Kyle Donald",
  description:
    "Software engineer in Carrickfergus, Northern Ireland. Realtime data systems on GCP.",
  url: "https://kyledonald.com",
  location: "Carrickfergus, NI",
};

// Set a link to null to hide it everywhere.
export const LINKS: { label: string; href: string | null }[] = [
  { label: "GitHub", href: "https://github.com/kyledonald" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kyle-donald1/" },
  { label: "Email", href: null }, // hidden for now; LinkedIn is the contact route
];

export const NAV = [
  { label: "projects", href: "/projects/" },
  { label: "blog", href: "/blog/" },
];

// Apprenticeship rotations at CME, in order. Last entry = current role.
export const ROTATIONS: { role: string; skills: string; href?: string }[] = [
  { role: "Desktop Support", skills: "on-site support · teamwork" },
  { role: "Frontend, Clearing Online Risk Engine", skills: "vue.js · playwright" },
  { role: "IT Compliance", skills: "project mgmt · application security" },
  { role: "Network Reliability Engineering", skills: "observability · metrics" },
  { role: "Cyber Threat Intelligence", skills: "threat intel · exec writing" },
  { role: "Reliability Engineering Ops", skills: "linux · disaster recovery" },
  {
    role: "Market Surveillance",
    skills: "java (beam) · bigquery (sql) · dataflow",
    href: "https://www.cmegroup.com/market-regulation/market-surveillance.html",
  },
];

// Projects page "someday" list. Keep it high level.
export const WISHLIST: { title: string; note: string }[] = [
  {
    title: "A home for lapsed language learners",
    note: "For people who got a language to a high level at school and then had nowhere to take it. Resources, maybe some gamification, notes and community. AI makes it easy to ask why bother, but the mental, personal and social upside is huge.",
  },
  {
    title: "A workout app that actually works for me",
    note: "A personal iOS project, not another AI fitness app. Reps in reserve, machine setup notes, programs I can rejig mid-week, and balancing lifting with BJJ. No paywall, no ads.",
  },
];

// Shown first under Qualifications with the green dot. Set to null when done.
export const STATUS = {
  name: "Google Cloud Professional Agentic Architect",
  note: "Studying for it now (well, after Christmas, obviously)",
};
