# PharmaFlow

[![Backend CI](https://github.com/sitansudev/PharmaFlow/actions/workflows/backend.yml/badge.svg?branch=main)](https://github.com/sitansudev/PharmaFlow/actions/workflows/backend.yml)

PharmaFlow is a pharmacy management application for tracking medicines, inventory, purchases, sales, customers and supplier accounts. It includes a web application, an Express API and a Windows desktop project.

**Live application:** [pharmaflow-med.vercel.app](https://pharmaflow-med.vercel.app/)

## Features

- Manage medicines, categories, batches, stock levels and expiry information.
- Record purchases and sales, and view invoices and transaction history.
- Manage suppliers and review their purchase, payment and balance ledger.
- Manage customers and track outstanding amounts.
- View dashboard summaries and reports.
- Register and sign in with a user account.

### Account access

The hosted application currently permits registration. Accounts use the same pharmacy records; registration does **not** create a separate private pharmacy workspace for each user. Restrict access or add data isolation before using the application where users must not see or change the same records.

## Technology

| Area | Technologies |
| --- | --- |
| Web | Next.js 16, React 19, TypeScript, Tailwind CSS, TanStack Query |
| API | Node.js, Express 5, Prisma, PostgreSQL, JWT, bcrypt |
| Desktop | Electron and electron-builder |
| Tooling | pnpm, Turborepo, Vitest and GitHub Actions |

## Project structure

```text
PharmaFlow/
├── apps/
│   ├── backend/                 # Express API
│   │   ├── prisma/              # Database schema and migrations
│   │   └── src/
│   │       ├── config/          # Environment and API configuration
│   │       ├── database/        # Prisma client
│   │       ├── modules/         # Authentication and pharmacy features
│   │       └── shared/          # Shared middleware and utilities
│   ├── web/                     # Next.js web application
│   │   ├── app/                 # Pages and layouts
│   │   ├── components/          # User interface components
│   │   ├── context/             # Application state providers
│   │   ├── hooks/               # React hooks
│   │   ├── lib/                 # API client, validation and utilities
│   │   ├── services/            # API requests
│   │   └── types/               # Frontend types
│   └── docs/                    # Documentation application
├── packages/
│   ├── ui/                      # Shared UI package
│   ├── eslint-config/           # Shared ESLint configuration
│   └── typescript-config/       # Shared TypeScript configuration
├── desktop/                     # Electron application and packaging
│   ├── scripts/                 # Desktop build scripts
│   └── vendor/                  # Portable PostgreSQL runtime instructions
├── docker/                      # Local PostgreSQL configuration
├── tools/                       # Windows startup and backup scripts
├── launcher/                    # Windows launcher files
├── app/                         # Earlier application copies
├── web-deploy/                  # Earlier web application copy
├── .github/workflows/           # GitHub Actions workflows
├── pnpm-workspace.yaml          # Workspace packages and dependency settings
├── turbo.json                   # Turborepo tasks
├── vercel.json                  # Web and API deployment configuration
└── package.json                 # Root scripts and package manager
```

The repository also contains older application copies under `app/` and `web-deploy/`. The Vercel configuration uses `apps/web` and `apps/backend`.

## Local development

### Requirements

- Node.js 22 and pnpm 11.13.1, as used by backend CI.
- PostgreSQL, or Docker with Docker Compose.
- A **separate development database**. Do not use the production database for local setup or experiments.

### Install and configure

1. Clone the repository and install the workspace dependencies:

   ```sh
   git clone https://github.com/sitansudev/PharmaFlow.git
   cd PharmaFlow
   pnpm install --frozen-lockfile
   ```

2. Create `apps/backend/.env` locally with the following variables. Supply your own values; do not commit this file or share its contents.

   ```dotenv
   DATABASE_URL=<your-development-postgresql-connection-string>
   JWT_SECRET=<your-own-random-secret-at-least-32-characters>
   FRONTEND_URL=http://localhost:3000
   PORT=5001
   ```

   The connection string should point to your development database. URL-encode special characters in its username or password. `FRONTEND_URL` should match the browser origin used by the frontend.

3. Start PostgreSQL. To use the supplied Docker configuration, set `POSTGRES_PASSWORD` in your private shell environment, then run:

   ```sh
   docker compose -f docker/docker-compose.yml up -d
   ```

   Use the same password in your local `DATABASE_URL`. Changing `POSTGRES_PASSWORD` does not change the password in an existing PostgreSQL volume; update the database account separately. Never commit credentials. The legacy Windows startup script also expects `DATABASE_URL` to be set privately.

4. For a **new, empty development database**, generate the Prisma client and apply the current schema:

   ```sh
   pnpm --filter backend exec prisma generate
   pnpm --filter backend exec prisma db push
   ```

   `db push` changes the database schema. Do not run it against a production or existing database without a reviewed backup and migration plan. The hosted database was initialized separately, so establish its migration baseline before applying Prisma migrations to it.

5. Start the backend and web app in separate terminals:

   ```sh
   pnpm --filter backend dev
   ```

   ```sh
   pnpm --filter web dev
   ```

   Open [http://localhost:3000](http://localhost:3000). The API listens on port `5001` with the configuration above, and its health endpoint is at `http://localhost:5001/health`. The frontend uses `http://localhost:5001/api/v1` in development by default; `NEXT_PUBLIC_API_URL` can override that address when needed.

## Checks

```sh
pnpm --filter backend test:run
pnpm --filter backend build
pnpm --filter web build
```

The backend build generates the Prisma client before compiling TypeScript. The web production build may need network access to fetch its configured font.

## Deployment

The repository's `vercel.json` configures two Vercel services: the Next.js web app and the Express API. Requests under `/api/*` and `/health` are routed to the API; other requests go to the web app. The production frontend uses the same-origin `/api/v1` path by default.

Configure `DATABASE_URL`, `JWT_SECRET` and `FRONTEND_URL` securely in the Vercel project for the intended environment. Use the existing production database when redeploying an existing installation. A code deployment does not itself recreate the database; database migrations, restores and configuration changes must be planned separately. Verify the site and `/health` after deployment.

## Windows desktop

The `desktop/` directory contains the Electron application and packaging configuration. Building a Windows release requires the portable PostgreSQL runtime described in [desktop/vendor/README.md](desktop/vendor/README.md). The desktop project maintains a local database; it is separate from the hosted application's database.

## Security

Keep database URLs, JWT secrets and passwords in private environment or secret storage, not in the repository. For an existing PostgreSQL volume, changing an environment variable alone does not rotate the database account password. Review user access and back up data before changing database credentials or schemas.
