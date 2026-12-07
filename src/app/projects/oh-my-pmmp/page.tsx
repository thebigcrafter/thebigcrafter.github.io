"use client";

import { useEffect } from "react";

const projectUrl = "https://thebigcrafter.github.io/oh-my-pmmp";

export default function OhMyPmmpPage() {
	useEffect(() => {
		window.location.replace(projectUrl);
	}, []);

	return (
		<main className="grid min-h-[60vh] place-items-center p-8 text-center">
			<div>
				<p className="mb-4 text-xl">Opening oh-my-pmmp…</p>
				<a className="link" href={projectUrl}>
					Continue to oh-my-pmmp
				</a>
			</div>
		</main>
	);
}
