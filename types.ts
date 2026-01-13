export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  isFeatured?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  details?: string[]; // Pour les détails supplémentaires (KPIs, projets phares, etc.)
}

export interface Certification {
  name: string;
  issuer: string;
  year?: string;
}
