import { certifications, education } from '@/data/education';
import { categories } from '@/data/skills'
import { Chip, ChipList } from '@/components/ui/ChipList';
import { Period } from '@/components/ui/Entry';
import { Icon } from '@/components/ui/Icon';
import { Label, Section } from '@/components/ui/Section';
import { SkillCard } from '../ui/SkillCard';

export function SkillsSection() {
  return (
    <Section id="proyectos" title="Proyectos" className="flex flex-col gap-gutter-xl">
      <Label>Proyectos Destacados</Label>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <SkillCard key={category.code} category={category} />
        ))}
      </div>

    </Section>
  );
}
