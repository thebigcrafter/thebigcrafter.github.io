# thebigcrafter website

The official thebigcrafter organization website, built with Next.js, React,
Tailwind CSS and Prisma. It presents the organization's projects, members,
partners and community links.

## Requirements

- Node.js with pnpm support.
- PostgreSQL for the Prisma data source.
- A `DATABASE_URL` connection string for project, member, partner and feature
  data.
- `DISCORD_INVITE_LINK` for the `/discord` redirect.
- `GITHUB_TOKEN` is optional, but allows authenticated GitHub API requests for
  live repository metrics.

The home page reads organization data through Prisma. Project cards and metric
cards also use public GitHub and Poggit endpoints. The website does not include
a local database seed or migration workflow, so database provisioning and data
management remain deployment responsibilities.

## Development

Install the locked dependencies and start the development server:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The main page is
implemented in [`src/app/page.tsx`](src/app/page.tsx); shared UI components
are under `src/components`.

## Checks

Run the repository checks before delivery:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

`pnpm install` runs Prisma Client generation through the existing
`postinstall` script. Keep `pnpm-lock.yaml` authoritative for dependency
updates and do not commit local environment files or database credentials.

## Deployment

The application can be deployed to a Next.js-compatible host. Configure the
required environment variables and PostgreSQL connection in the deployment
environment, then run the production build and `pnpm start`. This repository
does not define a GitHub Actions deployment workflow; deployment automation is
managed by the hosting environment.

## Organization links

- [thebigcrafter on GitHub](https://github.com/thebigcrafter)
- [thebigcrafter projects](https://github.com/thebigcrafter?tab=repositories)
