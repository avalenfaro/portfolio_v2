import type { ReactNode } from 'react';

type TimelineProps = { first?: boolean; last?: boolean };

function TimelineMarker({ first, last }: TimelineProps) {
  // El punto queda alineado con la primera línea del título (centro a 12px).
  // -bottom-16 (64px) cruza el padding de la tarjeta (24px x 2) y el gap entre tarjetas (16px),
  // así la línea sigue continua entre un trabajo y el siguiente.
  const lineClass =
    first && last ? null : first ? 'top-3 -bottom-16' : last ? 'top-0 h-3' : 'top-0 -bottom-16';

  return (
    <>
      {lineClass && (
        <span aria-hidden="true" className={`absolute -left-2 hidden w-px bg-outline/60 sm:block ${lineClass}`} />
      )}
      <span
        aria-hidden="true"
        className="absolute -left-[13px] top-[7px] hidden h-2.5 w-2.5 rounded-full border-2 border-outline bg-surface transition-colors duration-state-change group-hover:border-primary group-hover:bg-primary sm:block"
      />
    </>
  );
}

/**
 * Fila de dos columnas (meta + contenido) con hover. Reutilizada por
 * experiencia, investigación y proyectos.
 */
export function Entry({ meta, children, timeline }: { meta: ReactNode; children: ReactNode, timeline?: TimelineProps }) {
  return (
    <article className="group relative grid sm:grid-cols-8 gap-gutter-md rounded p-gutter-lg -mx-gutter-lg border border-transparent transition-colors duration-state-change ease-state-change hover:bg-surface-container hover:border-outline-variant">
      <div className="sm:col-span-2 pt-1 flex flex-col gap-gutter-xs">{meta}</div>
      <div className="sm:col-span-6 flex flex-col gap-gutter-sm">
        {timeline && <TimelineMarker {...timeline} />}
        {children}
        </div>
    </article>
  );
}

export function EntryTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-title text-title-md text-on-surface text-balance transition-colors duration-state-change group-hover:text-primary">
      {children}
    </h3>
  );
}

export function EntryText({ children }: { children: ReactNode }) {
  return <p className="font-body text-body-sm text-on-surface-variant text-pretty text-justify">{children}</p>;
}

export function Period({ children }: { children: ReactNode }) {
  return <span className="font-mono text-mono-xs text-on-surface-variant uppercase tabular-nums">{children}</span>;
}
