export type Experience = {
  id: string;
  period: string;
  role: string;
  company: string;
  summary: string;
  stack: string[];
};

export const experience: Experience[] = [
  {
    id: 'option-spa',
    period: 'May 2024 – Abr 2026',
    role: 'Software Developer Lead',
    company: 'Option SpA',
    summary:
      'Lideré el desarrollo técnico de productos de software empresarial críticos, incluyendo soluciones para CODELCO y plataformas de retail de alta concurrencia en Chile, Perú y Colombia. Coordiné equipos técnicos, guié a desarrolladores y establecí prácticas de ingeniería orientadas a arquitecturas cloud-native.',
    stack: ['TypeScript', 'NestJS', 'React', 'Next.js', 'Kubernetes', 'Azure'],
  },
  {
    id: 'codelco-aa',
    period: 'Ene 2021 – May 2024',
    role: 'Full Stack Developer',
    company: 'CODELCO',
    summary:
      'Contribuí al desarrollo de más de 10 sistemas de recomendación operacional que respaldan la toma de decisiones mineras en tiempo real, asociados a un incremento reportado del 2 % en la producción anual. Integré pipelines de Databricks, APIs empresariales y flujos de CI/CD mediante Azure DevOps.',
    stack: ['Python', 'Databricks', 'React', 'PostgreSQL', 'Azure DevOps'],
  },
  {
    id: 'alaya',
    period: 'Dic 2019 – Ene 2021',
    role: 'Software Engineer',
    company: 'Alaya Digital Solutions',
    summary:
      'Desarrollé interfaces operacionales basadas en React y APIs de backend para sistemas industriales en las plantas concentradoras de CODELCO.',
    stack: ['React', 'Node.js', 'REST APIs', 'SQL Server'],
  },
];
