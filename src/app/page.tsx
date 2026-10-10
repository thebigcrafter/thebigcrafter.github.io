import Counter from "@/components/ui/Counter";
import MemberList from "@/components/ui/MemberList";
import PartnerList from "@/components/ui/PartnerList";
import ProjectList from "@/components/ui/ProjectList";
import prisma from "@/libs/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
	const projects = await prisma.projects.findMany();
	const members = await prisma.members.findMany();
	const partners = await prisma.partners.findMany();

	return (
		<>
			<Header />
			<div className="my-12 grid place-items-center">
				<div className="h-full w-10/12">
					<p className="block text-3xl text-base-content">
						Open Source Plugins
					</p>
					<ProjectList projects={projects} />
				</div>
			</div>
			<div className="my-12 grid place-items-center">
				<div className="h-full w-10/12">
					<p className="block text-3xl text-base-content">Members</p>
					<MemberList members={members} />
				</div>
			</div>
			<div className="my-12 grid place-items-center">
				<div className="h-full w-10/12">
					<p className="block text-3xl text-base-content">Partners</p>
					<PartnerList partners={partners} />
				</div>
			</div>
			<div className="my-12 grid place-items-center">
				<div className="h-full w-10/12">
					<p className="block text-3xl">Stats</p>
					<Counter />
				</div>
			</div>
		</>
	);
}

function Header() {
	return (
		<div className="grid h-96 place-items-center">
			<div className="w-11/12">
				<div>
					<p className="bg-gradient-to-r from-[#F28D9F] to-[#F28F79] bg-clip-text py-2 text-center text-6xl font-bold text-transparent">
						thebigcrafter
					</p>
				</div>
				<div>
					{" "}
					<p className="text-center text-5xl font-semibold text-white">
						Plugins for a{" "}
						<span className="animate-text bg-gradient-to-r from-[#64b3f4] via-[#a044ff] to-[#FFB75E] bg-clip-text text-center text-6xl text-transparent">
							new era
						</span>
					</p>
				</div>
				<div className="my-2">
					<p className="text-center text-2xl font-semibold text-base-content">
						High-quality open-source plugins for Minecraft server
						softwares.
					</p>
				</div>
			</div>
		</div>
	);
}
