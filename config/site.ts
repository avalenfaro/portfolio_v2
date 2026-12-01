export type NavItem = {
  label: string;
  href: string;
  /** Si existe, el ítem es un ancla de la home y se resalta con scroll-spy. */
  sectionId?: string;
};

export const site = {
  name: 'Álvaro Valenzuela',
  headline: 'Software Engineer · AI & Machine Learning',
  tagline: 'I build scalable enterprise systems, ML pipelines, and LLM-driven applications.',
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
  { label: 'About', href: '/#about', sectionId: 'about' },
  { label: 'Experience', href: '/#experience', sectionId: 'experience' },
  { label: 'Research', href: '/#research', sectionId: 'research' },
  { label: 'Skills & Education', href: '/#skills', sectionId: 'skills' },
  { label: 'Projects', href: '/projects' },
];
