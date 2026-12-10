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
