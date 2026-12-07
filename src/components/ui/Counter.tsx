import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CounterItem from "./CounterItem";
import { faCube } from "@fortawesome/free-solid-svg-icons";
import { faDiscord, faGithub } from "@fortawesome/free-brands-svg-icons";

interface GitHubRepository {
	stargazers_count: number;
}

interface DiscordWidget {
	presence_count: number;
}

interface PoggitPlugin {
	downloads: number;
}

export default async function Counter() {
	const [poggitDownloads, githubStars, discordMembers] = await Promise.all([
		getPoggitDownloads(),
		getGitHubStars(),
		getDiscordMembers(),
	]);

	return (
		<div className="my-6 grid w-full auto-cols-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			<a
				href="https://poggit.pmmp.io/plugins/by/thebigcrafter"
				target="_blank"
				rel="noopener noreferrer"
			>
				<CounterItem
					title="Poggit downloads"
					data={poggitDownloads}
					icon={<FontAwesomeIcon icon={faCube} />}
				/>
			</a>
			<a
				href="https://github.com/thebigcrafter"
				target="_blank"
				rel="noopener noreferrer"
			>
				<CounterItem
					title="GitHub stars"
					data={githubStars}
					icon={<FontAwesomeIcon icon={faGithub} />}
				/>
			</a>
			<a
				href="https://discord.com/invite/nbrqWj3t"
				target="_blank"
				rel="noopener noreferrer"
			>
				<CounterItem
					title="Discord members"
					data={discordMembers}
					icon={<FontAwesomeIcon icon={faDiscord} />}
				/>
			</a>
		</div>
	);
}

async function getGitHubStars(): Promise<number | null> {
	const headers = process.env.GITHUB_TOKEN
		? { Authorization: "Bearer " + process.env.GITHUB_TOKEN }
		: undefined;
	const repos = await fetchJson<GitHubRepository[]>(
		"https://api.github.com/users/thebigcrafter/repos?per_page=100",
		headers,
	);

	if (!repos || !Array.isArray(repos)) {
		return null;
	}

	return repos.reduce((total, repo) => total + repo.stargazers_count, 0);
}

async function getDiscordMembers(): Promise<number | null> {
	const widget = await fetchJson<DiscordWidget>(
		"https://discord.com/api/v10/guilds/1087729577004122112/widget.json",
	);

	return typeof widget?.presence_count === "number"
		? widget.presence_count
		: null;
}

async function getPoggitDownloads(): Promise<number | null> {
	const plugins = await fetchJson<PoggitPlugin[]>(
		"https://poggit.pmmp.io/plugins.json?repo_owner=thebigcrafter",
	);

	if (!plugins || !Array.isArray(plugins)) {
		return null;
	}

	return plugins.reduce(
		(total, plugin) =>
			total +
			(typeof plugin.downloads === "number" ? plugin.downloads : 0),
		0,
	);
}

async function fetchJson<T>(
	url: string,
	headers?: HeadersInit,
): Promise<T | null> {
	try {
		const response = await fetch(url, {
			headers,
			cache: "force-cache",
		});

		if (!response.ok) {
			return null;
		}

		return (await response.json()) as T;
	} catch {
		return null;
	}
}
