import { research } from '@/data/research';
import { ChipList } from '@/components/ui/ChipList';
import { Entry, EntryText, EntryTitle } from '@/components/ui/Entry';
import { Icon } from '@/components/ui/Icon';
import { Label, Section } from '@/components/ui/Section';

export function ResearchSection() {
  return (
    <Section id="research" title="Research">
      <Label>Investigación</Label>
      <div className="flex flex-col gap-gutter-md">
        {research.map((item) => (
          <Entry
            key={item.id}
            meta={
              <>
                <span className="font-mono text-mono-xs text-primary uppercase">{item.kind}</span>
                <span className="font-label text-label-sm text-on-surface-variant">{item.venue}</span>
              </>
            }
          >
            <EntryTitle>
              <a href={item.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-gutter-xs">
                <span>{item.title}</span>
                <Icon
                  name="arrow-outward"
                  className="h-4 w-4 shrink-0 transition-transform duration-arrow-nudge group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </EntryTitle>
            <EntryText>{item.summary}</EntryText>
            <ChipList items={item.methods} label="Research methods" className="pt-gutter-xs" />
            <div className="pt-gutter-sm">
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary hover:text-on-surface transition-colors duration-state-change"
              >
                <Icon name="pdf" />
                Ver Investigación en PDF
              </a>
            </div>
          </Entry>
        ))}
      </div>
    </Section>
  );
}
