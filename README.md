# thebigcrafter website

Static organization website for thebigcrafter, built with Next.js, React and Tailwind CSS. The site exports HTML, CSS and JavaScript into the \`out/\` directory and does not need a database or application server at runtime.

## Content

The home page reads its project, member and partner cards from:

- \`src/data/projects.json\`
- \`src/data/members.json\`
- \`src/data/partners.json\`

The project and member records were recovered from the Git history before the old PostgreSQL migration. Review and update these snapshots if the team or project details changed after that point. Edit these files to update the site, then deploy again.

Project release tags and the Poggit, GitHub and Discord counters are fetched during the build. Their displayed values remain unchanged until the next successful deployment. If a public API is unavailable during a build, the site still builds and shows a dash for that metric or release tag.

## Local development

Requirements: Node.js 24 and pnpm 8.15.9.

\`\`\`sh
pnpm install --frozen-lockfile
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000).

## Static build

\`\`\`sh
pnpm install --frozen-lockfile
pnpm build
\`\`\`

The static site is written to \`out/\`. Preview it with any static file server.

## GitHub Pages

The workflow in \`.github/workflows/deploy-pages.yml\` builds the site and deploys \`out/\` when changes reach \`main\`. In repository settings, choose **Settings → Pages → Build and deployment → GitHub Actions**.

For the root organization URL \`https://thebigcrafter.github.io/\`, the repository must be named \`thebigcrafter.github.io\`. The build automatically uses the repository subpath while the repository still has a project name, and switches to the root path after it is renamed.

GitHub Pages requires this repository to be public on the GitHub Free organization plan. No database credentials, GitHub token or Discord invite environment variable is required to build and deploy.
