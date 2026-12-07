import { portfolioService } from "@/server/services/portfolio.service";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage() {
  const { profile, focusAreas, featuredProjects, experience } =
    await portfolioService.getHomePageData();

  const whatsappUrl = portfolioService.buildWhatsAppUrl(profile.whatsappNumber);

  return (
    <>
      <HeroSection profile={profile} />
      <AboutSection profile={profile} focusAreas={focusAreas} />
      <ProjectsSection
        projects={featuredProjects}
        githubUrl={profile.githubUrl}
      />
      <ExperienceSection items={experience} />
      <ContactSection profile={profile} whatsappUrl={whatsappUrl} />
    </>
  );
}