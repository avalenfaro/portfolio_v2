import type { ReactNode } from 'react';

/**
 * Fila de dos columnas (meta + contenido) con hover. Reutilizada por
 * experiencia, investigación y proyectos.
 */
export function Entry({ meta, children }: { meta: ReactNode; children: ReactNode }) {
  return (
    <article className="group relative grid sm:grid-cols-8 gap-gutter-md rounded p-gutter-lg -mx-gutter-lg border border-transparent transition-colors duration-state-change ease-state-change hover:bg-surface-container hover:border-outline-variant">
      <div className="sm:col-span-2 pt-1 flex flex-col gap-gutter-xs">{meta}</div>
      <div className="sm:col-span-6 flex flex-col gap-gutter-sm">{children}</div>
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
