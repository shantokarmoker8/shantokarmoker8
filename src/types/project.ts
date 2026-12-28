export interface ProjectLink {
  github: string;
  backendGithub?: string;
  live: string;
  certificate?: string;
}

export interface ProjectControl {
  key: string;
  action: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  futureImprovements: string[];
  links: ProjectLink;
  controls?: ProjectControl[];
}