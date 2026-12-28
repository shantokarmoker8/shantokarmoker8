import projectsData from "./projects.json";
import type { Project } from "@/types/project";

export const projects: Project[] = projectsData as Project[];

export const getProjectBySlug = (
  slug: string
): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};