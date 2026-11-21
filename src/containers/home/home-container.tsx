import { AboutSection } from "./about/about-section";
import { ContactSection } from "./contact/contact-section";
import { ExperienceSection } from "./experience/experience-section";
import { HeroSection } from "./hero/hero-section";
import { ProjectsSection } from "./projects/projects-section";
import { SectionHashScroll } from "./section-hash-scroll";
import { SkillsSection } from "./skills/skills-section";

/** Composes the one-page portfolio. Each section owns its own animations. */
export function HomeContainer() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
      <SectionHashScroll />
    </>
  );
}
