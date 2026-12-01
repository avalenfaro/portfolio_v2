
import { projects } from '@/data/projects';
import { ChipList } from '@/components/ui/ChipList';
import { EntryText, EntryTitle, Period } from '@/components/ui/Entry';
import { Icon } from '@/components/ui/Icon';
import { ProjectImage } from '../ui/ProjectImage';

const externalLink =
  'inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary hover:text-on-surface transition-colors duration-state-change';

export function ProjectList() {
  if (projects.length === 0) {
    return (
      <div className="rounded border border-dashed border-outline p-gutter-lg">
        <p className="font-title text-title-md text-on-surface">
          No projects published yet
        </p>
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
        <li
          key={project.slug}
          className="grid grid-cols-[5rem_8rem_minmax(0,1fr)] items-start gap-gutter-md"
        >
          {/* Date */}
          <div className="pt-1">
            <Period>{project.year}</Period>
          </div>

          {/* Project image */}
          <div>
            {project.image && (
              <ProjectImage
                src={project.image}
                alt={`Preview of ${project.title}`}
              />
            )}
          </div>

          {/* Project information */}
          <div className="min-w-0">
            <EntryTitle>{project.title}</EntryTitle>

            <EntryText>{project.summary}</EntryText>

            <ChipList
              items={project.stack}
              label="Technologies used"
              className="pt-gutter-xs"
            />

            {(project.href || project.repo) && (
              <div className="flex flex-wrap gap-gutter-lg pt-gutter-sm">
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={externalLink}
                  >
                    <Icon name="arrow-outward" />
                    Live site
                  </a>
                )}

                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={externalLink}
                  >
                    <Icon name="github" />
                    Source
                  </a>
                )}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
