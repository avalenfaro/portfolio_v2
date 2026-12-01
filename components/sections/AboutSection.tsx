import { about } from '@/data/profile';
import { RichText } from '@/lib/rich-text';
import { Section } from '@/components/ui/Section';

export function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="flex flex-col gap-gutter-md">
        {about.map((paragraph) => (
          <p key={paragraph} className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty text-justify">
            <RichText text={paragraph} />
          </p>
        ))}
      </div>
    </Section>
  );
}
