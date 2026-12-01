type SkillCategory = {
  number: string;
  code: string;
  title: string;
  description: string;
  skills: string[];
};

export const categories: SkillCategory[] = [
  {
    number: "01",
    code: "AI",
    title: "AI & Machine Learning",
    description: "Aplicación de modelos de aprendizaje automático para sistemas de autoayuda.",
    skills: [
      "Python",
      "PyTorch",
      "Scikit-learn",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  {
    number: "02",
    code: "LLM",
    title: "LLM Engineering",
    description: "Aplicaciones basadas en LLMs.",
    skills: [
      "Transformers",
      "RAG",
      "Embeddings",
      "Vector DBs",
      "AI Agents",
    ],
  },
  {
    number: "03",
    code: "SWE",
    title: "Software Engineering",
    description: "Diseño de soluciones escalables y desarrollo de aplicaciones de alta concurrencia.",
    skills: [
      "TypeScript",
      "Node.js",
      "NestJS",
      "React / Next.js",
      "PostgreSQL",
    ],
  },
  {
    number: "04",
    code: "CLOUD",
    title: "Infrastructure & Cloud",
    description: "Infraestructura y despliegue.",
    skills: [
      "Docker",
      "Kubernetes",
      "Microsoft Azure",
      "Databricks",
      "CI/CD",
    ],
  },
];
