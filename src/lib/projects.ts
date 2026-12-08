import projectData from "@/data/projects.json";
import type Project from "@/types/Project";

export const projects = projectData as Project[];

export function getProjectBySlug(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}
