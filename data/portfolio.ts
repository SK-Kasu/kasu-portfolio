import type {
  Profile,
  Project,
  ExperienceItem,
  FocusArea,
} from "@/types/portfolio";
export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const PROFILE_DATA: Profile = {
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/SK-Kasu",
      handle: "@SK-Kasu",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/kenan-onyango1/",
      handle: "LinkedIn",
    },
    {
      platform: "X",
      url: "https://x.com/SirKasu",
      handle: "@SirKasu",
    },
    {
      platform: "Instagram",
      url: "https://www.instagram.com/_kasu.sk/",
      handle: "@_kasu.sk",
    },
  ],
  name: "Suleiman Kenan Onyango",
  displayName: "Kasu",
  brandMark: "S.K.",
  tagline: "Software Developer · IT Support & Networking · Digital Solutions",
  headline: "I build practical digital products and support the systems behind them.",
  bio: "An early-career software developer and technical practitioner focused on building clean, accessible web applications and maintaining reliable network infrastructure.",
  aboutLead:
    "I'm a developer and IT practitioner who enjoys solving practical problems with clean, maintainable code and dependable systems.",
  aboutBody:
    "My work spans full-stack web development, LAN/WAN network support, and user-facing technical operations—bridging software interfaces with the infrastructure they run on.",
  githubUrl: "https://github.com/SK-Kasu",
  email: "kenanonyango@gmail.com",
  whatsappNumber: "+2541133650172",
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: "web-dev",
    title: "Full-Stack Web",
    subtitle: "TypeScript & React",
    description:
      "Building responsive interfaces and structured REST APIs with Next.js, Node.js, Express, and PostgreSQL.",
  },
  {
    id: "networking",
    title: "IT & Networking",
    subtitle: "LAN/WAN & Systems",
    description:
      "IP addressing, VLAN configuration, switch/router diagnostics, structured cabling, and hardware troubleshooting.",
  },
  {
    id: "solutions",
    title: "Digital Solutions",
    subtitle: "Integration & Support",
    description:
      "Payment API integration flows, technical documentation, and practical customer-facing problem solving.",
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    slug: "chamaflow",
    title: "ChamaFlow",
    category: "Group Savings Application",
    status: "Sandbox Integration",
    summary:
      "Group savings and contribution management application built for chamas.",
    details:
      "Focused on transaction-state tracking, input validation, and Safaricom Daraja API integration using STK Push in a sandbox environment.",
    stack: ["React", "Tailwind CSS", "Vite", "Express", "PostgreSQL", "Daraja API"],
    featured: true,
  },
  {
    slug: "i-tourism-planner",
    title: "I-Tourism Planner",
    category: "Regional Tourism Platform",
    status: "In Development",
    summary:
      "Tourism discovery and trip-planning platform focused on Nyanza and Western Kenya.",
    details:
      "Structured around relational data modeling with Prisma and PostgreSQL to organize regional destinations, itineraries, and local listings.",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL"],
    featured: true,
  },
  {
    slug: "ai-pet-personality-analyzer",
    title: "AI Pet Personality Analyzer",
    category: "Full-Stack Web App",
    status: "Prototype",
    summary:
      "Web application analyzing pet traits and behavioral inputs to generate structured personality profiles.",
    details:
      "Built with a decoupled React frontend and Express/PostgreSQL backend featuring API health monitoring and cross-origin request handling.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    featured: true,
    repoUrl: "https://github.com/SK-Kasu/AI-pet-personality-analyzer-",
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "kplc",
    role: "IT Support & Networking",
    organization: "KPLC (Kenya Power)",
    location: "Kisumu",
    period: "Field Experience",
    highlights: [
      "LAN/WAN structured cabling, port activation, IP addressing, and VLAN configuration.",
      "Switch and router troubleshooting, fiber splicing/testing, and VHF radio preventive maintenance.",
      "Technical documentation and user-facing infrastructure support.",
    ],
  },
  {
    id: "tokimo",
    role: "Digital & Customer Support",
    organization: "Tokimo Hardware Suppliers Ltd",
    location: "Kenya",
    period: "Sales & Digital Operations",
    highlights: [
      "Managed social media presence, digital customer inquiries, and sales support operations.",
    ],
  },
  {
    id: "education",
    role: "BSc. Computer Science ",
    organization: "Undergraduate Studies",
    location: "Kenya",
    period: "Expected Completion: November 2026",
    highlights: [
      "Core coursework in software engineering, computer networks, relational databases, and operating systems.",
    ],
  },
];