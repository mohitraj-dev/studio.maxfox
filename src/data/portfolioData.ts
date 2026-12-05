export interface PortfolioStat {
  value: string;
  unit?: string;
  label: string;
  accent?: boolean;
}

export interface PortfolioSkill {
  number: string;
  title: string;
  description: string;
}

export interface PortfolioWorkItem {
  id: string;
  title: string;
  badge?: string;
  status: string;
  previewLabel: string;
  gradient: string;
}

export const PORTFOLIO_NAV = {
  brandName: "Mohit Raj",
  markSrc: "/assets/portfolio/mark.png",
  markAlt: "MaxFox Studio mark",
  links: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Studio", href: "#studio" },
    { label: "MaxFox Studio", href: "/" },
  ],
  cta: {
    label: "Let's talk",
    href: "#contact",
  },
};

export const PORTFOLIO_HERO = {
  availability: "Available for work · Bangalore",
  headlineLead: "Stories you can",
  headlineMid: "see, hear",
  headlineAccent: "and feel.",
  intro:
    "I'm Mohit Raj, an indie and AI filmmaker, video editor and designer. Founder and Creative Director of MaxFox Studio. I take ideas from script to final frame.",
  primaryCta: {
    label: "View my work",
    href: "#work",
  },
  secondaryCta: {
    label: "Hire me",
    href: "#contact",
  },
  card: {
    portraitSrc: "/assets/portfolio/portrait.png",
    portraitAlt: "Portrait of Mohit Raj",
    name: "Mohit Raj",
    subtitle: "Filmmaker · Editor · Designer",
    markSrc: "/assets/portfolio/mark.png",
  },
};

export const PORTFOLIO_STATS: PortfolioStat[] = [
  {
    value: "5+",
    label: "Years of video editing",
    accent: true,
  },
  {
    value: "100+",
    label: "Chroma and compositing works",
  },
  {
    value: "500+",
    label: "Cinematic photo edits",
  },
  {
    value: "22",
    unit: " min+",
    label: "AI film created",
  },
];

export const PORTFOLIO_SKILLS_SECTION = {
  eyebrow: "WHAT I DO",
  heading: "One creator. The full pipeline.",
  skills: [
    {
      number: "01",
      title: "Video Editing",
      description:
        "50+ trailers and 50+ reels. Podcasts, music videos, brand ads and commercial promos.",
    },
    {
      number: "02",
      title: "Filmmaking & AI Film",
      description:
        "Pre-production to post. Scripts, storyboards, short films and AI-generated storytelling.",
    },
    {
      number: "03",
      title: "Graphic Design",
      description:
        "30+ film posters, brand kits, logos, brochures, carousels, thumbnails and pitch decks.",
    },
    {
      number: "04",
      title: "Sound & Score",
      description:
        "Impacts, bass, risers, ambience and orchestral background scores with layered mixing.",
    },
    {
      number: "05",
      title: "Shooting & Lighting",
      description:
        "Solo podcast production, multi-angle cameras, lighting, mic setup and photography.",
    },
    {
      number: "06",
      title: "Colour & Type",
      description:
        "Cinematic colour grading and a strong eye for typography and clean, minimal layouts.",
    },
  ] satisfies PortfolioSkill[],
  tools: [
    "CapCut",
    "Photoshop",
    "Lightroom",
    "Snapseed",
    "Canva",
    "PicsArt",
    "BandLab",
    "Suno AI",
  ],
};

export const PORTFOLIO_WORK_SECTION = {
  eyebrow: "SELECTED WORK",
  heading: "Frames that speak.",
  featured: {
    id: "featured-ai-film",
    badge: "Featured · AI Film · 22 min+",
    title: "Coming soon",
    status: "Coming soon",
    previewLabel: "Film still coming soon",
    gradient:
      "radial-gradient(ellipse at 72% 30%, #e8641d 0%, #5a2008 34%, #120a07 72%)",
  } satisfies PortfolioWorkItem,
  items: [
    {
      id: "trailers-promos",
      title: "Trailers & Promos",
      status: "Coming soon",
      previewLabel: "Coming soon",
      gradient: "linear-gradient(160deg, #3a1706, #0f0b09)",
    },
    {
      id: "film-posters",
      title: "Film Posters",
      status: "Coming soon",
      previewLabel: "Coming soon",
      gradient: "linear-gradient(200deg, #7a300b, #140c08)",
    },
    {
      id: "brand-identity",
      title: "Brand Identity",
      status: "Coming soon",
      previewLabel: "Coming soon",
      gradient: "linear-gradient(140deg, #201a17, #4a1e09)",
    },
  ] satisfies PortfolioWorkItem[],
};

export const PORTFOLIO_STUDIO_SECTION = {
  eyebrow: "MY STUDIO",
  heading: "Crafting Stories. Creating Experiences.",
  description:
    "MaxFox Studio is my creative production and post-production studio: video and social content, audio, branding and visual identity.",
  logoSrc: "/assets/portfolio/logo-color.png",
  logoAlt: "MaxFox Studio logo",
  linkLabel: "maxfoxstudio.com →",
  linkHref: "/",
};

export const PORTFOLIO_CONTACT = {
  headingLead: "Let's make your next",
  headingAccent: "story unforgettable.",
  email: "maxfoxstudio@gmail.com",
  phoneDisplay: "+91 82100 90970",
  phoneHref: "tel:+918210090970",
  instagramLabel: "@maxfoxstudio",
  instagramHref: "https://instagram.com/maxfoxstudio",
  copyright: "© 2026 Mohit Raj · MaxFox Studio",
};
