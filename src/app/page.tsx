import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { AboutBlock } from "@/components/AboutBlock";
import { ExperienceBlock } from "@/components/ExperienceBlock";
import { SkillsBlock } from "@/components/SkillsBlock";
import { EducationBlock } from "@/components/EducationBlock";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <div className="relative">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
          <AboutBlock />
          <ExperienceBlock />
          <SkillsBlock />
          <EducationBlock />
        </div>
        <ContactFooter />
      </main>
    </>
  );
}
