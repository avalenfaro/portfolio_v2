import Link from 'next/link';
import { nav, site } from '@/config/site';
import { Icon } from '@/components/ui/Icon';
import { SideNav } from './SideNav';

const iconLink =
  'block text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary';

export function Rail() {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-5/12 lg:flex-col lg:justify-between lg:py-24">
      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            <Link href="/" className="hover:text-primary transition-colors duration-state-change">
              {site.name}
            </Link>
          </h1>
          <h2 className="font-headline text-headline-md text-on-surface">{site.headline}</h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-xs text-pretty pt-gutter-xs">
            {site.tagline}
          </p>
        </div>
        <SideNav items={nav} />
      </div>

      <div className="mt-8 lg:mt-0 flex flex-wrap items-center gap-gutter-lg">
        <ul className="flex items-center gap-gutter-md" aria-label="Social links">
          <li>
            <a href={site.links.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub (opens in a new tab)" className={iconLink}>
              <Icon name="github" className="h-6 w-6" />
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn (opens in a new tab)" className={iconLink}>
              <Icon name="linkedin" className="h-6 w-6" />
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} aria-label={`Email ${site.name}`} className={iconLink}>
              <Icon name="mail" className="h-6 w-6" />
            </a>
          </li>
        </ul>

        <a
          href={site.links.cv}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary text-on-primary font-label text-label-sm transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Icon name="download" />
          Descargar CV
        </a>
      </div>
    </header>
  );
}
