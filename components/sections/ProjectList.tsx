import { projects } from '@/data/projects';
import { ChipList } from '@/components/ui/ChipList';
import { Entry, EntryText, EntryTitle, Period } from '@/components/ui/Entry';
import { Icon } from '@/components/ui/Icon';

const externalLink =
  'inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary hover:text-on-surface transition-colors duration-state-change';

export function ProjectList() {
  if (projects.length === 0) {
    return (
      <div className="rounded border border-dashed border-outline p-gutter-lg">
        <p className="font-title text-title-md text-on-surface">No projects published yet</p>
        <p className="font-body text-body-sm text-on-surface-variant pt-gutter-xs max-w-prose">
          Add an entry to <code className="font-mono text-mono-xs text-primary">data/projects.ts</code> and it will
          appear here.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-gutter-md">
      {projects.map((project) => (
        <li key={project.slug}>
          <Entry meta={<Period>{project.year}</Period>}>
            <EntryTitle>{project.title}</EntryTitle>
            <EntryText>{project.summary}</EntryText>
            <ChipList items={project.stack} label="Technologies used" className="pt-gutter-xs" />
            {(project.href || project.repo) && (
              <div className="flex flex-wrap gap-gutter-lg pt-gutter-sm">
                {project.href && (
                  <a href={project.href} target="_blank" rel="noreferrer noopener" className={externalLink}>
                    <Icon name="arrow-outward" />
                    Live site
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer noopener" className={externalLink}>
                    <Icon name="github" />
                    Source
                  </a>
                )}
              </div>
            )}
          </Entry>
        </li>
      ))}
    </ul>
  );
}
