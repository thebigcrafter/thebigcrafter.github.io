export interface GitHubRelease {
	tag_name?: unknown;
	html_url?: unknown;
}

export interface ProjectRelease {
	tagName: string;
	url: string;
}

export async function getLatestRelease(
	repoName: string,
): Promise<ProjectRelease | null> {
	try {
		const headers = new Headers({
			Accept: "application/vnd.github+json",
		});

		if (process.env.GITHUB_TOKEN) {
			headers.set("Authorization", `Bearer ${process.env.GITHUB_TOKEN}`);
		}

		const response = await fetch(
			`https://api.github.com/repos/thebigcrafter/${encodeURIComponent(repoName)}/releases/latest`,
			{
				headers,
				cache: "force-cache",
			},
		);

		if (!response.ok) {
			return null;
		}

		const release = (await response.json()) as GitHubRelease;
		if (typeof release.tag_name !== "string") {
			return null;
		}

		return {
			tagName: release.tag_name,
			url:
				typeof release.html_url === "string"
					? release.html_url
					: `https://github.com/thebigcrafter/${encodeURIComponent(repoName)}/releases/latest`,
		};
	} catch {
		return null;
	}
}
