import { experience } from '@/data/experience';
import { site } from '@/config/site';
import { ChipList } from '@/components/ui/ChipList';
import { Entry, EntryText, EntryTitle, Period } from '@/components/ui/Entry';
import { Icon } from '@/components/ui/Icon';
import { Label, Section } from '@/components/ui/Section';

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <Label>Experiencia Laboral</Label>
      <ol className="flex flex-col gap-gutter-md">
        {experience.map((job, i) => (
          <li key={job.id}>
            <Entry 
              meta={<Period>{job.period}</Period>}
              timeline={{ first: i === 0, last: i === experience.length - 1 }}>
              <EntryTitle>
                {job.role} · {job.company}
              </EntryTitle>
              <EntryText>{job.summary}</EntryText>
              <ChipList items={job.stack} label="Technologies used" className="pt-gutter-xs" />
            </Entry>
          </li>
        ))}
      </ol>

      {/* <div className="pt-gutter-lg">
        <a
          href={site.links.cv}
          target="_blank"
          rel="noreferrer noopener"
          className="group inline-flex items-center gap-gutter-xs font-title text-title-md text-on-surface transition-colors duration-state-change ease-state-change hover:text-primary"
        >
          Ver Currículum
          <Icon
            name="arrow-outward"
            className="h-4 w-4 transition-transform duration-arrow-nudge ease-arrow-nudge group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      </div> */}
    </Section>
  );
}
