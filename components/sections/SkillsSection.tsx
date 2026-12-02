import { certifications, education } from '@/data/education';
import { categories } from '@/data/skills'
import { Chip, ChipList } from '@/components/ui/ChipList';
import { Period } from '@/components/ui/Entry';
import { Icon } from '@/components/ui/Icon';
import { Label, Section } from '@/components/ui/Section';
import { SkillCard } from '../ui/SkillCard';

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills & Education" className="flex flex-col gap-gutter-xl">
      <Label>Proyectos Destacados</Label>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <SkillCard key={category.code} category={category} />
        ))}
      </div>

      <div className="flex flex-col gap-gutter-md pt-gutter-xl">
        <Label>Educación y Certificaciones</Label>
        {education.map((item) => (
          <div key={item.institution} className="grid sm:grid-cols-8 gap-gutter-sm items-center">
            <span className="sm:col-span-2">
              <Period>{item.period}</Period>
            </span>
            <div className="sm:col-span-6">
              <p className="font-title text-title-md text-on-surface">{item.institution}</p>
              <p className="font-body text-body-sm text-on-surface-variant">{item.program}</p>
            </div>
          </div>
        ))}
        <ul className="flex flex-wrap gap-gutter-sm pt-gutter-xs" aria-label="Certifications">
          {certifications.map((cert) => (
            <li key={cert}>
              <Chip>
                <Icon name="verified" />
                {cert}
              </Chip>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
