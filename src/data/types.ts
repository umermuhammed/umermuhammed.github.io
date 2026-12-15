export type UmerDomain =
  | 'Computer Vision & Edge AI'
  | '3D AI & CAD Systems'
  | 'Biomedical ML'
  | 'Cloud & Auto-Scaling'
  | 'Commercial Web';

export type UmerVisualKind =
  | 'traffic-yolo'
  | 'archigen-cad'
  | 'autoscalemart-aws'
  | 'bipop-ml'
  | 'commercial-web';

export interface ProjectMetric {
  value: string;
  label: string;
  context?: string;
}

export interface ProjectCapture {
  src: string;
  caption: string;
  kind: 'product' | 'hardware' | 'architecture';
}

export interface PipelineStage {
  stage: string;
  title: string;
  detail: string;
  badge: string;
}

export interface UmerFlagshipProject {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  domain: UmerDomain;
  year: string;
  context: string;
  role: string;
  status: string;
  accent: string;
  visualKind: UmerVisualKind;
  summary: string;
  heroStatement: string;
  problem: string;
  solution: string;
  challenges: string[];
  results: ProjectMetric[];
  techStack: string[];
  architecture: PipelineStage[];
  captures: ProjectCapture[];
  liveUrl?: string;
}

export interface CommercialWebBuild {
  id: string;
  title: string;
  domainUrl: string;
  liveUrl?: string;
  category: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  heroImage?: string;
  midImage?: string;
  interactiveMockup?: 'taco-grill';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
}

export interface SkillCluster {
  code: string;
  title: string;
  description: string;
  tools: string[];
}
