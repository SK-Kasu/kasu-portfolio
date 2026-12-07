import { portfolioRepository } from "@/server/repositories/portfolio.repository";
import type { Project } from "@/types/portfolio";

export const portfolioService = {
  async getHomePageData() {
    const [profile, focusAreas, allProjects, experience] = await Promise.all([
      portfolioRepository.findProfile(),
      portfolioRepository.findFocusAreas(),
      portfolioRepository.findAllProjects(),
      portfolioRepository.findExperience(),
    ]);

    const featuredProjects = allProjects.filter((project) => project.featured);

    return {
      profile,
      focusAreas,
      featuredProjects,
      experience,
    };
  },

  async getAllProjects(): Promise<Project[]> {
    return portfolioRepository.findAllProjects();
  },

  async getProjectBySlug(slug: string): Promise<Project | null> {
    const normalizedSlug = slug.trim().toLowerCase();
    if (!normalizedSlug) {
      return null;
    }

    return portfolioRepository.findProjectBySlug(normalizedSlug);
  },

  buildWhatsAppUrl(whatsappNumber: string, message?: string): string {
    const digitsOnly = whatsappNumber.replace(/\D/g, "");
    const defaultText =
      message ?? "Hi S.K , I viewed your portfolio and would like to connect.";
    return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(defaultText)}`;
  },
};