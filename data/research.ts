export type Research = {
  id: string;
  kind: string;
  venue: string;
  title: string;
  href: string;
  summary: string;
  methods: string[];
};

export const research: Research[] = [
  {
    id: 'keystroke-dynamics',
    kind: 'Tésis Universitaria',
    venue: 'USACH · 2025',
    title: 'Predicción de la dificultad Percibida ante una tarea de búsqueda en estudiantes de enseñanda básica a partir del análisis de dinámicas de tipeo',
    href: 'https://avalenfaro.dev/documents/tesis.pdf',
    summary:
      'Investigación de la relación entre los patrones de escritura, el comportamiento de búsqueda y la dificultad percibida de las tareas, mediante la aplicación de técnicas de análisis estadístico y Machine Learning sobre datos de interacción conductual.',
    methods: ['Python', 'Scikit-learn', 'Feature Engineering', 'Statistical Analysis'],
  },
];
