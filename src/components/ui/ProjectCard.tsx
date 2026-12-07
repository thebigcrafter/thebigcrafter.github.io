import type Project from "@/types/Project";
import Link from "next/link";

interface GitHubRelease {
	tag_name?: unknown;
}

export default async function ProjectCard({ project }: { project: Project }) {
	const releaseTag = await getLatestReleaseTag(project.githubRepoName);

	return (
		<div
			className="card w-auto bg-neutral text-neutral-content"
			style={{ border: "2px solid " + project.primaryColor }}
		>
			<div className="card-body">
				<h2
					className="card-title text-2xl font-bold"
					style={{ color: project.primaryColor }}
				>
					{project.name}{" "}
					{releaseTag ? (
						<span
							className="badge text-white"
							style={{ backgroundColor: project.primaryColor }}
						>
							{releaseTag}
						</span>
					) : null}
				</h2>
				<p
					className="text-lg font-light italic"
					style={{ color: project.primaryColor }}
				>
					{project.shortDescription}
				</p>
				<p>{project.longDescription}</p>
				<div className="card-actions justify-end">
					<Link
						href={"/projects/" + project.githubRepoName}
						className="btn text-white"
						style={{ backgroundColor: project.primaryColor }}
					>
						Get Started
					</Link>
				</div>
			</div>
		</div>
	);
}

async function getLatestReleaseTag(repoName: string): Promise<string | null> {
	try {
		const headers = new Headers({
			Accept: "application/vnd.github+json",
		});

		if (process.env.GITHUB_TOKEN) {
			headers.set("Authorization", "Bearer " + process.env.GITHUB_TOKEN);
		}

		const response = await fetch(
			"https://api.github.com/repos/thebigcrafter/" +
				encodeURIComponent(repoName) +
				"/releases/latest",
			{
				headers,
				cache: "force-cache",
			},
		);

		if (!response.ok) {
			return null;
		}

		const release = (await response.json()) as GitHubRelease;
		return typeof release.tag_name === "string" ? release.tag_name : null;
	} catch {
		return null;
	}
}
