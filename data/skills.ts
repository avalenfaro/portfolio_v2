type SkillCategory = {
  number: string;
  code: string;
  title: string;
  skills: string[];
  problem: string;
  howSolved: string;
  caseUrl?: string;
};

export const categories: SkillCategory[] = [
  {
    number: "01",
    code: "AI",
    title: "Gestión de vehículos",
    skills: [
      "Leaflet.js",
      "GeoJSON",
      "CI/CD",
      "Kubernetes",
      "Azure",
      "NestJS",
      "NextJS",
      "PostgreSQL",
    ],
    problem:
      "La operación necesitaba conocer la ubicación y distribución de los vehículos industriales dentro de la planta.",
    howSolved:
      "Desarrollé un plano interactivo que permite al personal visualizar, ubicar y reorganizar vehículos mediante una interfaz de arrastrar y soltar.",
  },
  {
    number: "02",
    code: "LLM",
    title: "Sistemas recomendadores",
    skills: [
      "NestJS",
      "ReactJS",
      "Ingeniería de Requerimientos",
      "Kubernetes",
      "Azure Insights",
    ],
    problem:
      "Se requería mejorar la toma de decisiones mediante recomendaciones basadas en variables operacionales.",
    howSolved:
      "Gestioné el ciclo completo de múltiples sistemas recomendadores, desde el levantamiento de requerimientos hasta su desarrollo, puesta en marcha y monitoreo.",
  },
  {
    number: "03",
    code: "SWE",
    title: "Alertas automatizadas",
    skills: [
      "Python",
      "Node.js",
      "PostgreSQL",
      "Azure Pub/Sub",
      "CronJobs",
    ],
    problem:
      "Se necesitaba responder oportunamente a eventos críticos detectados por sensores industriales.",
    howSolved:
      "Desarrollé un sistema de notificaciones automatizadas basado en eventos para procesar y distribuir alertas mediante correo electrónico.",
  },
  {
    number: "04",
    code: "CLOUD",
    title: "Formularios concurrentes",
    skills: [
      "NextJS",
      "NestJS",
      "Microsoft Azure",
      "CI/CD",
    ],
    problem:
      "Se requería desplegar formularios de captura de datos en distintas regiones, cumpliendo requisitos legales específicos.",
    howSolved:
      "Implementé un módulo parametrizable y reutilizable que facilitó el despliegue de formularios en distintas zonas geográficas.",
  },
];
