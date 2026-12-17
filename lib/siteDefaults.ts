export interface SiteDefaults {
  [key: string]: string;
  hero_headline: string;
  hero_subtext: string;
  hero_cta_label: string;
  hero_cta_url: string;
  hero_secondary_label: string;
  hero_secondary_url: string;

  status_badge: string;
  status_headline: string;

  about_text: string;
  about_tagline: string;
  about_role: string;
  about_location: string;

  currently_building: string;
  currently_reading: string;
  currently_targeting: string;

  site_title: string;
  meta_description: string;
  footer_text: string;
  contact_email: string;
  linkedin_url: string;
  github_url: string;
  calendar_url: string;
}

export const DEFAULT_SITE_CONFIG: SiteDefaults = {
  hero_headline: "I'm Josh. I'm building toward product leadership at B2B SaaS & dev tools startups.",
  hero_subtext: "Third-year CS student studying SaaS products, writing PRDs, and building prototypes. Still trying to find my way out of Earth-616.",
  hero_cta_label: "See my work",
  hero_cta_url: "/work",
  hero_secondary_label: "Book a chat",
  hero_secondary_url: "#contact",

  status_badge: "Open to internships",
  status_headline: "Josh's Product Lab",

  about_text:
    "I'm studying Computer Science at SRMIST. I started out writing C++ and building full-stack web apps. I found I was just as interested in deciding what to build and who it would help as I was in writing code.\n\nAt AlienHouse Networks, I worked as a Product Manager intern on user journeys and product specs with an eight-person engineering team. I also lead operations at Founders Club SRMIST, helping the team run campus events.\n\nI'm looking for Associate Product Manager or Founder's Office roles at B2B SaaS and developer-tools companies.",
  about_tagline: "Why a CS student builds products instead of just writing algorithms.",
  about_role: "SRMIST · 3rd Year B.Tech CSE",
  about_location: "Chennai, India · UTC+5:30",

  currently_building: "",
  currently_reading: "Inspired by Marty Cagan & The Mom Test",
  currently_targeting: "APM / Founder's Office Internships (Summer/Fall 2026)",

  site_title: "Josh's Product Lab",
  meta_description: "Josh's portfolio of product work, case studies, and campus events.",
  footer_text: "© 2026 Josh's Product Lab. Built by me with Next.js & Framer Motion.",
  contact_email: "josh@example.com",
  linkedin_url: "https://linkedin.com/in/joshcodz",
  github_url: "https://github.com/joshcodz",
  calendar_url: "https://linkedin.com/in/joshcodz",
};
