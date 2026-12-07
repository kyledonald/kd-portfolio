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
  { label: "writing", href: "/writing/" },
  { label: "about", href: "/about/" },
  { label: "contact", href: "/contact/" },
];
