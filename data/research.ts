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
    kind: 'Academic Thesis',
    venue: 'USACH · 2025',
    title: 'Keystroke Dynamics and Search Behavior for Perceived Task Difficulty Prediction',
    href: 'https://avalenfaro.dev/documents/tesis.pdf',
    summary:
      'Research investigating the relationship between typing patterns, search behavior, and perceived task difficulty, applying statistical analysis and machine learning techniques to behavioral interaction data.',
    methods: ['Python', 'Scikit-learn', 'Feature Engineering', 'Statistical Analysis'],
  },
];
