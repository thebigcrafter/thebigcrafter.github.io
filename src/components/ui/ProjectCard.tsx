import type Project from "@/types/Project";
import { getLatestRelease } from "@/lib/github";

export default async function ProjectCard({ project }: { project: Project }) {
	const latestRelease = await getLatestRelease(project.githubRepoName);
	const statusLabel =
		project.status === "archived" ? "Archived" : "Maintained";

	return (
		<article
			className="card w-auto border-2 bg-neutral text-neutral-content"
			style={{ borderColor: project.primaryColor }}
			aria-labelledby={`project-${project.slug}`}
		>
			<div className="card-body gap-4">
				<div className="flex flex-wrap items-center gap-2">
					<span className="badge badge-outline">
						{project.category}
					</span>
					<span
						className={`badge ${project.status === "archived" ? "badge-ghost" : "badge-success"}`}
					>
						{statusLabel}
					</span>
					{latestRelease && (
						<a
							className="badge text-white"
							href={latestRelease.url}
							style={{ backgroundColor: project.primaryColor }}
						>
							{latestRelease.tagName}
						</a>
					)}
				</div>
				<h3
					id={`project-${project.slug}`}
					className="card-title text-2xl font-bold"
					style={{ color: project.primaryColor }}
				>
					{project.name}
				</h3>
				<p className="text-lg font-medium">
					{project.shortDescription}
				</p>
				<p className="text-base-content/80">{project.description}</p>
				<div className="card-actions justify-end">
					<a
						href={project.detailPath}
						className="btn text-white"
						style={{ backgroundColor: project.primaryColor }}
					>
						Project details
					</a>
				</div>
			</div>
		</article>
	);
}
