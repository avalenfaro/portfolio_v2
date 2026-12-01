export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { title: 'AI & Machine Learning', items: ['Python', 'PyTorch', 'Scikit-learn', 'Feature Engineering', 'Model Evaluation'] },
  { title: 'LLM Engineering', items: ['Transformers', 'RAG', 'Embeddings', 'Vector DBs', 'AI Agents'] },
  { title: 'Software Engineering', items: ['TypeScript', 'Node.js', 'NestJS', 'React / Next.js', 'PostgreSQL'] },
  { title: 'Infrastructure & Cloud', items: ['Docker', 'Kubernetes', 'Microsoft Azure', 'Databricks', 'CI/CD'] },
];
