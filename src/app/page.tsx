import Counter from "@/components/ui/Counter";
import MemberList from "@/components/ui/MemberList";
import PartnerList from "@/components/ui/PartnerList";
import ProjectList from "@/components/ui/ProjectList";
import members from "@/data/members.json";
import partners from "@/data/partners.json";
import { projects } from "@/lib/projects";

const maintainedProjects = projects.filter(
	(project) => project.status === "active",
);
const archivedProjects = projects.filter(
	(project) => project.status === "archived",
);
const maintainedGroups = [
	{
		id: "maintained-plugins",
		title: "Plugins and server tools",
		projects: maintainedProjects.filter(
			(project) => project.category === "Plugin",
		),
	},
	{
		id: "maintained-libraries",
		title: "Libraries and virions",
		projects: maintainedProjects.filter(
			(project) => project.category !== "Plugin",
		),
	},
];
const archivedGroups = [
	{
		id: "archived-plugins",
		title: "Plugins and server tools",
		projects: archivedProjects.filter(
			(project) => project.category === "Plugin",
		),
	},
	{
		id: "archived-libraries",
		title: "Libraries and virions",
		projects: archivedProjects.filter(
			(project) => project.category !== "Plugin",
		),
	},
];

export default function HomePage() {
	return (
		<>
			<Header />
			<main>
				<section
					className="my-12 grid place-items-center"
					aria-labelledby="projects-heading"
				>
					<div className="h-full w-10/12">
						<h2
							id="projects-heading"
							className="block text-3xl text-base-content"
						>
							Projects
						</h2>
						<p className="mt-2 max-w-2xl text-base-content/75">
							Browse plugins, libraries and tools created by
							thebigcrafter.
						</p>
						<section
							className="mt-10"
							aria-labelledby="maintained-heading"
						>
							<h3
								id="maintained-heading"
								className="text-2xl text-base-content"
							>
								Maintained projects
								<span className="ml-2 align-middle text-base text-base-content/60">
									{maintainedProjects.length}
								</span>
							</h3>
							{maintainedGroups.map(
								(group) =>
									group.projects.length > 0 && (
										<section
											key={group.id}
											className="mt-8"
											aria-labelledby={group.id}
										>
											<h4
												id={group.id}
												className="text-xl text-base-content"
											>
												{group.title}
											</h4>
											<ProjectList
												projects={group.projects}
											/>
										</section>
									),
							)}
						</section>
						{archivedProjects.length > 0 && (
							<section
								className="mt-14"
								aria-labelledby="archived-heading"
							>
								<h3
									id="archived-heading"
									className="text-2xl text-base-content"
								>
									Archived projects
									<span className="ml-2 align-middle text-base text-base-content/60">
										{archivedProjects.length}
									</span>
								</h3>
								<p className="mt-2 max-w-2xl text-base-content/75">
									Archived repositories remain listed with
									their source and release links.
								</p>
								{archivedGroups.map(
									(group) =>
										group.projects.length > 0 && (
											<section
												key={group.id}
												className="mt-8"
												aria-labelledby={group.id}
											>
												<h4
													id={group.id}
													className="text-xl text-base-content"
												>
													{group.title}
												</h4>
												<ProjectList
													projects={group.projects}
												/>
											</section>
										),
								)}
							</section>
						)}
					</div>
				</section>
				<section
					className="my-12 grid place-items-center"
					aria-labelledby="members-heading"
				>
					<div className="h-full w-10/12">
						<h2
							id="members-heading"
							className="block text-3xl text-base-content"
						>
							Members
						</h2>
						<MemberList members={members} />
					</div>
				</section>
				<section
					className="my-12 grid place-items-center"
					aria-labelledby="partners-heading"
				>
					<div className="h-full w-10/12">
						<h2
							id="partners-heading"
							className="block text-3xl text-base-content"
						>
							Partners
						</h2>
						<PartnerList partners={partners} />
					</div>
				</section>
				<section
					className="my-12 grid place-items-center"
					aria-labelledby="stats-heading"
				>
					<div className="h-full w-10/12">
						<h2
							id="stats-heading"
							className="block text-3xl text-base-content"
						>
							Stats
						</h2>
						<Counter />
					</div>
				</section>
			</main>
		</>
	);
}

function Header() {
	return (
		<header className="grid h-96 place-items-center">
			<div className="w-11/12">
				<p className="bg-gradient-to-r from-[#F28D9F] to-[#F28F79] bg-clip-text py-2 text-center text-6xl font-bold text-transparent">
					thebigcrafter
				</p>
				<p className="text-center text-5xl font-semibold text-white">
					Projects for a{" "}
					<span className="animate-text bg-gradient-to-r from-[#64b3f4] via-[#a044ff] to-[#FFB75E] bg-clip-text text-6xl text-transparent">
						new era
					</span>
				</p>
				<p className="my-2 text-center text-2xl font-semibold text-base-content">
					Open-source plugins, libraries and tools for Minecraft
					servers.
				</p>
			</div>
		</header>
	);
}
