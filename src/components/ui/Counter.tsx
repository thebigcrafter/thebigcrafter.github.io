"use server";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CounterItem from "./CounterItem";
import { faCube } from "@fortawesome/free-solid-svg-icons";
import { faDiscord, faGithub } from "@fortawesome/free-brands-svg-icons";
import axios from "axios";

export default async function () {
	const poggitDownloads: number = await getPoggitDownloads();
	const githubStars: number = await getGitHubStars();
	const discordMembers: number = await getDiscordMembers();

	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			<CounterItem
				title="Poggit downloads"
				data={poggitDownloads}
				icon={<FontAwesomeIcon icon={faCube} />}
			/>
			<CounterItem
				title="GitHub stars"
				data={githubStars}
				icon={<FontAwesomeIcon icon={faGithub} />}
			/>
			<CounterItem
				title="Discord members"
				data={discordMembers}
				icon={<FontAwesomeIcon icon={faDiscord} />}
			/>
		</div>
	);
}

async function getGitHubStars(): Promise<number> {
	const { data } = await axios.get(
		`https://api.github.com/users/thebigcrafter/repos`,
		{
			headers: {
				Authorization: `token ${process.env.GITHUB_TOKEN}`,
			},
		}
	);

	let starsCount = 0;

	data.forEach((repo: any) => {
		starsCount += repo.stargazers_count;
	});

	return starsCount;
}

async function getDiscordMembers(): Promise<number> {
	const { data } = await axios.get(
		"https://discord.com/api/v10/guilds/1087729577004122112/widget.json",
		{
			headers: {
				Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
			},
		}
	);

	return data.presence_count;
}

async function getPoggitDownloads(): Promise<number> {
	const { data } = await axios.get(
		"https://poggit.pmmp.io/releases.json?fields=repo_name,downloads"
	);

	let downloadsCount = 0;

	data.forEach((plugin: { repo_name: string; downloads: number }) => {
		if (plugin.repo_name.split("/")[0] == "thebigcrafter") {
			downloadsCount += plugin.downloads;
		}
	});

	return downloadsCount;
}
