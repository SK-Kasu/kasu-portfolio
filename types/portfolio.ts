export type ProjectStatus =
  | "Prototype"
  | "Sandbox Integration"
  | "In Development";

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  details: string;
  stack: string[];
  featured: boolean;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface FocusArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}
export interface SocialLink {
  platform: "GitHub" | "LinkedIn" | "X" | "Instagram";
  url: string;
  handle: string;
}

export interface Profile {
  name: string;
  displayName: string;
  brandMark: string;
  tagline: string;
  headline: string;
  bio: string;
  aboutLead: string;
  aboutBody: string;
  githubUrl: string;
  linkedinUrl?: string;
  email: string;
  whatsappNumber: string;
  socials: SocialLink[];
}