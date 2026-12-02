import { AboutSection } from '@/components/sections/AboutSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ResearchSection } from '@/components/sections/ResearchSection';
import { SkillsSection } from '@/components/sections/SkillsSection';

export default function HomePage() {
  return (
    <>
      <AboutSection />
      <ExperienceSection />
      <ResearchSection />
      <SkillsSection />
      <EducationSection />
    </>
  );
}
