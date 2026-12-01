import type { Metadata } from 'next';
import { ProjectList } from '@/components/sections/ProjectList';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Selected software, ML, and LLM projects.',
};

export default function ProjectsPage() {
  return (
    <Section id="projects" title="Projects">
      <ProjectList />
    </Section>
  );
}
