"use server";

import Project from "@/types/Project";
import axios from "axios";
import Link from "next/link";

export default async function ({ project }: { project: Project }) {
	const { data } = await axios.get(
		`https://api.github.com/repos/thebigcrafter/${project.githubRepoName}/releases/latest`,
		{
			headers: {
				Authorization: `token ${process.env.GITHUB_TOKEN}`,
			},
		}
	);

	return (
		<div
			className="card w-auto bg-neutral text-neutral-content"
			style={{ boxShadow: `0 4px 6px -1px ${project.primaryColor}` }}
		>
			<div className="card-body">
				<h2
					className="card-title text-2xl font-bold"
					style={{ color: `${project.primaryColor}` }}
				>
					{project.name}{" "}
					{data.tag_name ? (
						<div
							className="badge text-white"
							style={{
								backgroundColor: `${project.primaryColor}`,
							}}
						>
							{data.tag_name}
						</div>
					) : null}
				</h2>
				<p
					className="text-lg font-light italic"
					style={{ color: `${project.primaryColor}` }}
				>
					{project.shortDescription}
				</p>
				<p>{project.longDescription}</p>
				<div className="card-actions justify-end">
					<Link href={`/projects/${project.githubRepoName}`}>
						<button
							className="btn text-white"
							style={{
								backgroundColor: `${project.primaryColor}`,
							}}
						>
							Get Started
						</button>
					</Link>
				</div>
			</div>
		</div>
	);
}
