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
    period: 'May 2024 – Apr 2026',
    role: 'Software Developer Lead',
    company: 'Option SpA',
    summary:
      'Led technical development of critical enterprise software products, including solutions for CODELCO and high-concurrency retail platforms across Chile, Peru, and Colombia. Coordinated technical teams, mentored developers, and established cloud-native engineering practices.',
    stack: ['TypeScript', 'NestJS', 'React', 'Next.js', 'Kubernetes', 'Azure'],
  },
  {
    id: 'codelco-aa',
    period: 'Jan 2021 – May 2024',
    role: 'Full Stack Developer',
    company: 'CODELCO Advanced Analytics',
    summary:
      'Contributed to more than 10 operational recommendation systems supporting real-time mining decisions, associated with a reported 2% annual production increase. Integrated Databricks pipelines, enterprise APIs, and Azure DevOps CI/CD workflows.',
    stack: ['Python', 'Databricks', 'React', 'PostgreSQL', 'Azure DevOps'],
  },
  {
    id: 'alaya',
    period: 'Dec 2019 – Jan 2021',
    role: 'Software Engineer',
    company: 'Alaya Digital Solutions',
    summary:
      'Developed React-based operational interfaces and backend APIs for industrial systems at CODELCO mining concentrator plants.',
    stack: ['React', 'Node.js', 'REST APIs', 'SQL Server'],
  },
];
