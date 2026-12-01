import type { ReactNode } from 'react';

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-gutter-xs rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container">
      {children}
    </span>
  );
}

export function ChipList({ items, label, className = '' }: { items: string[]; label: string; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-gutter-sm ${className}`} aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}
