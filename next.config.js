/** @type {import('next').NextConfig} */
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath =
	repositoryName && repositoryName !== "thebigcrafter.github.io"
		? "/" + repositoryName
		: "";

const nextConfig = {
	output: "export",
	trailingSlash: true,
	basePath,
	env: {
		NEXT_PUBLIC_BASE_PATH: basePath,
	},
	images: {
		unoptimized: true,
		remotePatterns: [
			{
				hostname: "avatars.githubusercontent.com",
			},
		],
	},
};

export default nextConfig;
