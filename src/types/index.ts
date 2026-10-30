export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  copyValue?: string;
}

export interface ExpertisePillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  metricsLabel: string;
  items: {
    name: string;
    detail: string;
  }[];
  constellationPoints: [number, number][];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  location: string;
  tag: string;
  highlights: string[];
  stack: string[];
}

export type DiagramType = 'multi-os-lab' | 'telemetry-stack' | 'pran-sanctuary' | 'ma-trading';

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  architectureNotes: string[];
  technologies: string[];
  diagramType: DiagramType;
  metrics: {
    label: string;
    value: string;
  }[];
}

