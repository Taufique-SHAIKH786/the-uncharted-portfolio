export type ExperienceMode = 'explore' | 'orbit' | 'cinematic';

export type ConstellationObjectId =
  | 'precision'
  | 'innovation'
  | 'freedom'
  | 'discipline'
  | 'expression'
  | 'creation';

export interface ConstellationNode {
  id: ConstellationObjectId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  actionLabel: string;
  targetSection: string;
  orbitRadius: number;
  orbitSpeed: number;
  orbitTilt: number;
  initialAngle: number;
  yOffset: number;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  summary: string;
  items: { name: string; note: string }[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  fullTitle: string;
  category: string;
  roleType: 'Team Lead' | 'Project Member' | 'Contributing Member';
  status: string;
  problemStatement: string;
  description: string;
  technologies: string[];
  contribution: string;
  keyComponents: string[];
  contextNote?: string;
  disclaimer?: string;
  imageSrc: string;
  imageAlt: string;
  imageFrame: 'phone' | 'landscape' | 'dashboard';
  githubUrl?: string;
}

export interface ProcessStage {
  code: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export interface InterestArtefact {
  id: 'horse-riding' | 'archery' | 'swordsmanship' | 'shayari-poetry';
  code: string;
  title: string;
  subtitle: string;
  worldId: 'freedom' | 'aim' | 'discipline' | 'expression';
  constellationId: ConstellationObjectId;
  videoSrc: string;
  description: string;
}
