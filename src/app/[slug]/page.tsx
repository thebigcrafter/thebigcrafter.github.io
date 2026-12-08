import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLatestRelease } from "@/lib/github";
import { getProjectBySlug, projects } from "@/lib/projects";

type ProjectPageProps = {
	params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
	return projects
		.filter((project) => project.slug !== "oh-my-pmmp")
		.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
	params,
}: ProjectPageProps): Promise<Metadata> {
	const { slug } = await params;
	const project = getProjectBySlug(slug);

	if (!project) {
		return {};
	}

	return {
		title: project.name,
		description: project.shortDescription,
	};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
	const { slug } = await params;
	const project = getProjectBySlug(slug);

	if (!project || project.slug === "oh-my-pmmp") {
		notFound();
	}

	const latestRelease = await getLatestRelease(project.githubRepoName);
	const repositoryUrl = `https://github.com/thebigcrafter/${project.githubRepoName}`;
	const releasesUrl = `${repositoryUrl}/releases`;
	const statusLabel =
		project.status === "archived" ? "Archived" : "Maintained";

	return (
		<main className="mx-auto min-h-[70vh] w-11/12 max-w-5xl py-12">
			<Link className="link link-hover text-base-content/75" href="/">
				Back to all projects
			</Link>
			<header
				className="mt-8 rounded-box border-l-4 bg-base-200 p-6 md:p-10"
				style={{ borderColor: project.primaryColor }}
			>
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
						<span
							className="badge text-white"
							style={{ backgroundColor: project.primaryColor }}
						>
							{latestRelease.tagName}
						</span>
					)}
				</div>
				<h1
					className="mt-5 text-4xl font-bold md:text-5xl"
					style={{ color: project.primaryColor }}
				>
					{project.name}
				</h1>
				<p className="mt-4 max-w-3xl text-xl leading-relaxed text-base-content/85">
					{project.shortDescription}
				</p>
				<div className="mt-7 flex flex-wrap gap-3">
					<a
						className="btn text-white"
						href={repositoryUrl}
						style={{ backgroundColor: project.primaryColor }}
					>
						GitHub repository
					</a>
					<a
						className="btn btn-neutral"
						href={latestRelease?.url ?? releasesUrl}
					>
						{latestRelease ? "Latest release" : "View releases"}
					</a>
				</div>
			</header>

			{project.status === "archived" && (
				<aside
					className="alert mt-8"
					aria-label="Archived project notice"
				>
					<span>
						This repository is archived and read-only. Its source
						code and existing releases remain available.
					</span>
				</aside>
			)}

			<div className="mt-10 grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(15rem,1fr)]">
				<section
					className="rounded-box bg-base-200 p-6"
					aria-labelledby="about-project"
				>
					<h2 id="about-project" className="text-2xl font-semibold">
						About this project
					</h2>
					<p className="mt-4 max-w-prose leading-relaxed text-base-content/80">
						{project.description}
					</p>
				</section>
				<aside
					className="rounded-box bg-base-200 p-6"
					aria-labelledby="project-links"
				>
					<h2 id="project-links" className="text-2xl font-semibold">
						Project links
					</h2>
					<ul className="mt-4 space-y-3">
						<li>
							<a
								className="link link-hover"
								href={`${repositoryUrl}#readme`}
							>
								README and setup
							</a>
						</li>
						<li>
							<a
								className="link link-hover"
								href={`${repositoryUrl}/issues`}
							>
								Issues and discussions
							</a>
						</li>
						<li>
							<a className="link link-hover" href={releasesUrl}>
								All releases
							</a>
						</li>
					</ul>
				</aside>
			</div>
		</main>
	);
}
