import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CounterItem from "./CounterItem";
import { faCube } from "@fortawesome/free-solid-svg-icons";
import { faDiscord, faGithub } from "@fortawesome/free-brands-svg-icons";
import axios from "axios";
import Link from "next/link";

interface GitHubRepository {
	stargazers_count: number;
}

export default async function Counter() {
	const [poggitDownloads, githubStars, discordMembers] = await Promise.all([
		getPoggitDownloads(),
		getGitHubStars(),
		getDiscordMembers(),
	]);

	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			<Link
				href="https://poggit.pmmp.io/plugins/by/thebigcrafter"
				target="_tab"
			>
				<CounterItem
					title="Poggit downloads"
					data={poggitDownloads}
					icon={<FontAwesomeIcon icon={faCube} className="" />}
				/>
			</Link>
			<Link href="https://github.com/thebigcrafter" target="_blank">
				<CounterItem
					title="GitHub stars"
					data={githubStars}
					icon={<FontAwesomeIcon icon={faGithub} className="" />}
				/>
			</Link>
			<Link href="/discord" target="_blank">
				<CounterItem
					title="Discord members"
					data={discordMembers}
					icon={<FontAwesomeIcon icon={faDiscord} className="" />}
				/>
			</Link>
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
		},
	);

	let starsCount = 0;

	data.forEach((repo: GitHubRepository) => {
		starsCount += repo.stargazers_count;
	});

	return starsCount;
}

async function getDiscordMembers(): Promise<number> {
	const { data } = await axios.get(
		"https://discord.com/api/v10/guilds/1087729577004122112/widget.json",
	);

	return data.presence_count;
}

async function getPoggitDownloads(): Promise<number> {
	const { data } = await axios.get(
		"https://poggit.pmmp.io/plugins.json?repo_owner=thebigcrafter",
	);

	const downloadsCount = data.reduce(
		(sum: number, { downloads }: { downloads: number }) => sum + downloads,
		0,
	);

	return downloadsCount;
}
