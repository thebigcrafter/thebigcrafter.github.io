import Header from "@/components/ui/Header";
import ProjectsList from "@/components/ui/ProjectsList";

export default function () {
	return (
		<>
			<Header />
			<div className="grid place-items-center">
				<div className="h-full w-10/12">
					<p className="text-3xl block">Open Source Plugins</p>
					<ProjectsList />
				</div>
			</div>
		</>
	);
}
