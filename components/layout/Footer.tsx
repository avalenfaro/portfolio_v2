import { site } from '@/config/site';
import { closing } from '@/data/profile';
import { RichText } from '@/lib/rich-text';

const link = 'text-on-surface hover:text-primary transition-colors duration-state-change';

export function Footer() {
  return (
    <footer className="pt-gutter-lg border-t border-outline-variant flex flex-col gap-gutter-sm text-on-surface-variant">
      <p className="font-body text-body-sm max-w-prose text-pretty">
        <RichText text={closing} /> Reach out via{' '}
        <a href={`mailto:${site.email}`} className={link}>
          Email
        </a>{' '}
        or{' '}
        <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener" className={link}>
          LinkedIn
        </a>
        .
      </p>
      <p className="font-label text-label-sm">© {new Date().getFullYear()} {site.name} · Set in Inter &amp; JetBrains Mono</p>
    </footer>
  );
}
