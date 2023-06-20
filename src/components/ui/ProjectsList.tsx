"use server";

import Project from "@/types/Project";
import projectsList from "../../data/projectsList.json";
import ProjectCard from "./ProjectCard";

export default async function () {
	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{(projectsList as Project[]).map((proj: Project) => {
				return <ProjectCard project={proj} key={proj.name} />;
			})}
		</div>
	);
}
