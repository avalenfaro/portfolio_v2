export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  stack: string[];
  href?: string; // demo o sitio
  repo?: string; // repositorio
};

// Cada proyecto nuevo es un objeto más en este arreglo.
export const projects: Project[] = [];
