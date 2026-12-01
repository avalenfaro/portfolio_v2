import type { ReactNode } from 'react';

export function Section({
  id,
  title,
  children,
  className = '',
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-label={title} className={`scroll-mt-16 lg:scroll-mt-24 ${className}`}>
      {/* Encabezado fijo solo en móvil; en desktop lo reemplaza la navegación lateral. */}
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-surface/90 px-6 py-4 backdrop-blur lg:sr-only">
        <h2 className="font-label text-label-md uppercase tracking-widest text-on-surface">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <h3 className="font-label text-label-md uppercase tracking-widest text-on-surface">{children}</h3>;
}
