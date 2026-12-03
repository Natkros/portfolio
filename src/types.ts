export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string[];
  tech: string[];
  overview: string;
  problem: string;
  architecture: string[];
  results: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
}

export interface PipelineStage {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  methods: string[];
  decisions: string;
}

export interface TechItem {
  name: string;
  category: 'core' | 'ai-ml' | 'systems' | 'cloud-tools' | 'web';
  scale: 'huge' | 'large' | 'medium' | 'regular';
  related: string[];
  description: string;
}

export interface TimelineMilestone {
  era: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
}
