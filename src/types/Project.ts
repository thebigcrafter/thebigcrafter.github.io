export type ProjectCategory = "Plugin" | "Virion" | "Library";

export type ProjectStatus = "active" | "archived";

export default interface Project {
	name: string;
	slug: string;
	githubRepoName: string;
	category: ProjectCategory;
	status: ProjectStatus;
	detailPath: string;
	shortDescription: string;
	description: string;
	primaryColor: string;
}
