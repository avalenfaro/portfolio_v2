export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  stack: string[];
  image?: string;
  href?: string; // demo o sitio
  repo?: string; // repositorio
};

// Cada proyecto nuevo es un objeto más en este arreglo.
export const projects: Project[] = [
  {
    slug: "srplmc1",
    title: "Sistema recomendador para la mina Chuquicamata",
    year: "2019",
    image: "/proyects/images/det_pmc.png",
    summary: "Sistema recomendador para la mina Chuquicamata",
    stack: ["Javascript", "Postgresql"],
  }
];
