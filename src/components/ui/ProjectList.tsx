import type Project from "@/types/Project";
import ProjectCard from "./ProjectCard";

export default async function ProjectList({
	projects,
}: {
	projects: Project[];
}) {
	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{projects.map((project) => (
				<ProjectCard project={project} key={project.name} />
			))}
		</div>
	);
}
