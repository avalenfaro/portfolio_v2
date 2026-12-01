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
    year: "2019",
    title: "Sistema recomendador para la minería",
    summary: "Emite recomendaciones cada turno operacional mediante un modelo predictivo. El sistema es capaz de registrar el feedback de los operadores a travez de su interfaz.",
    image: "/proyects/images/det_pmc.png",
    stack: ["Javascript", "Postgresql", "NestJS"],
  },
  {
    slug: "correo1",
    year: "2020",
    title: "Correos de alertas operacionales",
    summary: "Sistema que emite alertas via correo electronico cada vez que un sensor supera un umbral determinado por la operación.",
    image: "/proyects/images/email.png",
    stack: ["Javascript", "Postgresql", "NestJS"],
  }
];
