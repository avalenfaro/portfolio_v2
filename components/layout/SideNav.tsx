'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { NavItem } from '@/config/site';

export function SideNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [activeId, setActiveId] = useState(items.find((i) => i.sectionId)?.sectionId);

  // Scroll-spy: solo en la home, donde viven las secciones ancla.
  useEffect(() => {
    if (!onHome) return;
    const targets = items
      .map((i) => (i.sectionId ? document.getElementById(i.sectionId) : null))
      .filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActiveId(entry.target.id);
      },
      { rootMargin: '-25% 0px -60% 0px' },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [onHome, items]);

  return (
    <nav className="hidden lg:block pt-gutter-xl" aria-label="Main navigation">
      <ul className="flex flex-col gap-gutter-md w-max">
        {items.map((item) => {
          const active = item.sectionId ? onHome && activeId === item.sectionId : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'true' : undefined}
                className={`group flex items-center gap-gutter-md py-gutter-xs ${
                  active ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span
                  className={`h-px transition-all duration-state-change ease-state-change group-hover:w-16 group-hover:bg-on-surface ${
                    active ? 'w-16 bg-on-surface' : 'w-8 bg-outline'
                  }`}
                />
                <span className="font-label text-label-md uppercase tracking-widest">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
