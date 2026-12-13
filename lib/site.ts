/** Edit your personal details here. Empty strings are shown as "coming soon". */
export const site = {
  name: "Bilal Eljihani",
  alias: "HackerJacke",
  headline: "Software Developer | TypeScript, Python & Healthcare Technology",
  intro: "I build practical software solutions at the intersection of technology, healthcare and innovation.",
  location: "Rabat, Morocco",
  availability: "Open to freelance opportunities",
  github: "https://github.com/HackerJackec0p4t7",
  email: "",    // e.g. "you@domain.com"
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const nav = [
  { href: "/#about", label: "About" },
  { href: "/#lab", label: "Demo" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];
