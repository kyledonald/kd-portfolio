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
export const ROTATIONS: { role: string; skills: string }[] = [
  { role: "Desktop Support", skills: "on-site support · teamwork" },
  { role: "Frontend, Risk Engine", skills: "vue · javascript" },
  { role: "IT Compliance", skills: "project mgmt · security" },
  { role: "Network Engineering", skills: "observability · slos" },
  { role: "Cyber Threat Intelligence", skills: "threat intel · exec writing" },
  { role: "Reliability Engineering Ops", skills: "linux · disaster recovery" },
  { role: "Market Surveillance", skills: "dataflow · streaming" },
];

export const STATUS =
  "Studying for the Google Cloud Professional Agentic Architect cert (not until after Christmas, obviously)";
