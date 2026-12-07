import {
  PROFILE_DATA,
  FOCUS_AREAS,
  PROJECTS_DATA,
  EXPERIENCE_DATA,
} from "@/data/portfolio";
import type {
  Profile,
  FocusArea,
  Project,
  ExperienceItem,
} from "@/types/portfolio";

export const portfolioRepository = {
  async findProfile(): Promise<Profile> {
    return PROFILE_DATA;
  },

  async findFocusAreas(): Promise<FocusArea[]> {
    return FOCUS_AREAS;
  },

  async findAllProjects(): Promise<Project[]> {
    return PROJECTS_DATA;
  },

  async findProjectBySlug(slug: string): Promise<Project | null> {
    const project = PROJECTS_DATA.find((item) => item.slug === slug);
    return project ?? null;
  },

  async findExperience(): Promise<ExperienceItem[]> {
    return EXPERIENCE_DATA;
  },
};