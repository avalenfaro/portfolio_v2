export type NavItem = {
  label: string;
  href: string;
  /** Si existe, el ítem es un ancla de la home y se resalta con scroll-spy. */
  sectionId?: string;
};

export const site = {
  name: 'Álvaro Valenzuela',
  headline: 'Software Engineer',
  tagline: 'Desarrollo sistemas empresariales escalables, pipelines de Machine Learning y aplicaciones impulsadas por LLMs.',
  title: 'Álvaro Valenzuela — Software Engineer | AI & Machine Learning',
  description:
    'Software Engineer with 6 years of experience, focused on AI, Machine Learning, and LLM-driven applications.',
  email: 'avalenfaro@gmail.com',
  links: {
    github: 'https://github.com/avalenfaro',
    linkedin: 'https://www.linkedin.com/in/avalenfaro/',
    cv: 'https://avalenfaro.dev/documents/cv.pdf',
  },
};

/** Para sumar una página nueva: agrega una línea aquí y crea su carpeta en app/(site)/. */
export const nav: NavItem[] = [
{ label: 'Sobre mí', href: '/#about', sectionId: 'about' },
{ label: 'Experiencia', href: '/#experience', sectionId: 'experience' },
{ label: 'Investigación', href: '/#research', sectionId: 'research' },
{ label: 'Proyectos Destacados', href: '/#proyectos', sectionId: 'proyectos' },
{ label: 'Educación', href: '/#education', sectionId: 'education' },
// { label: 'Proyectos', href: '/projects' },
];
