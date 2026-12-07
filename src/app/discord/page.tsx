"use client";

import { useEffect } from "react";

const inviteUrl = "https://discord.com/invite/nbrqWj3t";

export default function DiscordPage() {
	useEffect(() => {
		window.location.replace(inviteUrl);
	}, []);

	return (
		<main className="grid min-h-[60vh] place-items-center p-8 text-center">
			<div>
				<p className="mb-4 text-xl">
					Opening the thebigcrafter Discord…
				</p>
				<a className="link" href={inviteUrl}>
					Continue to Discord
				</a>
			</div>
		</main>
	);
}
