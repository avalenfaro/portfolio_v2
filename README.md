# Portfolio — Next.js + Tailwind

Next.js (App Router, TypeScript) con exportación estática (`out/`).

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera out/
```

## Estructura

```
app/
  layout.tsx              # fuentes, metadata, spotlight
  (site)/layout.tsx       # columna lateral + footer (lo hereda toda página dentro de (site))
  (site)/page.tsx         # home: About, Experience, Research, Skills
  (site)/projects/page.tsx
components/
  layout/                 # Rail, SideNav (scroll-spy + ruta activa), Footer
  sections/               # una sección = un componente
  ui/                     # Chip, Entry, Section, Icon, Spotlight
config/site.ts            # datos del sitio, redes y navegación
data/                     # contenido (experience, research, skills, education, projects)
```

## Agregar proyectos

Agrega un objeto a `data/projects.ts`. Aparece en `/projects` automáticamente.

## Agregar otra página

1. Crea `app/(site)/<ruta>/page.tsx` (hereda la columna lateral).
2. Agrega una línea en `nav` de `config/site.ts`.

## Páginas de detalle por proyecto (opcional)

Crea `app/(site)/projects/[slug]/page.tsx` con `generateStaticParams()` que devuelva los slugs de `data/projects.ts`
(requerido por `output: 'export'`), cuando exista al menos un proyecto.

## Documentos

Los enlaces al CV y la tesis apuntan a `https://avalenfaro.dev/documents/...`. Para servirlos desde el propio
proyecto, colócalos en `public/documents/` y cambia las URLs en `config/site.ts` y `data/research.ts`.
