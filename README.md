# LaunchSaaS

[![LaunchSaaS](./github.svg)](https://github.com/hexuntao/launchsaas)

LaunchSaaS is a production-grade SaaS starter built on LaunchBase. It keeps the LaunchBase monorepo, package boundaries, Next.js apps, shared `@repo/*` packages, and oxfmt/oxlint workflow, then turns the product direction toward a complete SaaS v0.1 foundation.

## Based On LaunchBase

LaunchSaaS is not a direct copy of MkSaaS or a new stack. It is built on LaunchBase, and LaunchBase preserves upstream attribution to [`stack-found/vazen`](https://github.com/stack-found/vazen). Keep that relationship visible in README, NOTICE, license notes, and upstream sync documentation.

## v0.1 Goal

v0.1 targets a deployable SaaS foundation with a marketing site, auth, billing, credits, worker tasks, user management, API keys, email/newsletter, storage, content pages, and a first-class docs site. TASK-000 only performs brand replacement and planning; it does not implement those business modules.

## Feature Scope

- `apps/web` remains the product app for marketing, auth, dashboard, and future API route handlers.
- `apps/docs` remains a runnable Fumadocs documentation site and is a v0.1 product surface.
- `packages/*` keep shared ownership for UI, auth, db, Redis, RPC, security, analytics, telemetry, and email.
- Future v0.1 work will add config, billing, credits, worker, API key, storage, newsletter, and admin packages only through explicit tasks.

## Out Of Scope

- No Biome, OpenTelemetry, Mastra, assistant-ui, cron-job.org, Cloudflare D1, complex multi-tenant workspace, team collaboration, affiliate system, or AI agent/RAG feature.
- No direct `@radix-ui/*` business imports and no raw shadcn component dependency path.
- No API route placement under `[locale]`.
- No v0.1 business implementation in TASK-000.

## Tech Stack

- Runtime: Node.js 22+
- Package manager: pnpm 10 with workspace catalogs
- Build system: Turborepo
- Apps: Next.js 16, React 19, Tailwind CSS 4
- UI: shared `@repo/ui` and Base UI boundary
- API: oRPC and TanStack Query
- Auth: Better Auth
- Data: PostgreSQL, Drizzle ORM, Upstash Redis
- Observability: Sentry, PostHog, Evlog
- Docs: Fumadocs MDX
- Tooling: oxlint, oxfmt, commitlint, lefthook, Playwright

## Monorepo Structure

```txt
apps/
  web/      Product app
  docs/     Runnable documentation site
packages/
  analytics/  PostHog integration
  auth/       Better Auth setup
  db/         Drizzle schema and PostgreSQL client
  email/      React Email boundary
  redis/      Upstash Redis client and rate limiting
  rpc/        oRPC context and router exports
  security/   Security headers and CSP
  telemetry/  Sentry and Evlog integrations
  ui/         Shared UI primitives, styles, and fonts
tooling/      Shared workspace tooling
e2e/          Playwright end-to-end tests
docs/         Product and engineering planning docs
```

## Local Development

```bash
pnpm install
cp .env.example .env
cp apps/web/.env.example apps/web/.env
openssl rand -base64 32 # use this value for BETTER_AUTH_SECRET
pnpm docker:up
pnpm web:dev
```

The web app uses portless and is configured for `web.launchsaas.localhost`. The docs app is configured for `docs.launchsaas.localhost`.

Common commands:

```bash
pnpm dev
pnpm web:dev
pnpm docs:dev
pnpm lint
pnpm typecheck
pnpm build
pnpm web:e2e
pnpm docker:up
pnpm docker:down
```

## Docs Site

`apps/docs` is a first-class v0.1 surface, not a secondary Markdown folder. It owns Fumadocs config, MDX content, sidebar metadata, localized docs routes, docs home, and documentation-specific UI composition.

```bash
pnpm docs:dev
pnpm docs:build
```

## Worker

The planned v0.1 worker lives in `apps/worker` and will own Trigger.dev queues and scheduled tasks. It is not implemented in TASK-000. Until that task lands, `pnpm trigger:dev` is expected to be unavailable.

## Roadmap

- TASK-000: Brand replacement and v0.1 planning.
- TASK-001 to TASK-004: Product boundaries, config center, web route skeleton, and docs site foundation.
- TASK-005 to TASK-012: Database, auth, billing, credits, worker, user management, API keys, email/newsletter.
- TASK-013 to TASK-015: Storage, marketing/blog/legal/changelog, deployment docs, and smoke test.

See [`docs/product/V0_1_DEVELOPMENT_PLAN.md`](./docs/product/V0_1_DEVELOPMENT_PLAN.md), [`docs/product/V0_1_TASK_BREAKDOWN.md`](./docs/product/V0_1_TASK_BREAKDOWN.md), and [`docs/product/V0_1_ACCEPTANCE.md`](./docs/product/V0_1_ACCEPTANCE.md).

## v0.1 Development Entry Points

- Product requirements: [`docs/product/LAUNCHSAAS_V0_1_PRD.md`](./docs/product/LAUNCHSAAS_V0_1_PRD.md)
- Task execution order: [`docs/product/V0_1_TASK_BREAKDOWN.md`](./docs/product/V0_1_TASK_BREAKDOWN.md)
- Acceptance checklist: [`docs/product/V0_1_ACCEPTANCE.md`](./docs/product/V0_1_ACCEPTANCE.md)
- Architecture boundaries: [`docs/engineering/ARCHITECTURE.md`](./docs/engineering/ARCHITECTURE.md)
- Codex task rules: [`docs/engineering/CODEX_RULES.md`](./docs/engineering/CODEX_RULES.md)

## License

LaunchSaaS is licensed under the MIT License. See [LICENSE](LICENSE).

This repository is built on LaunchBase and preserves upstream MIT license obligations from Vazen. See [NOTICE.md](NOTICE.md) for attribution details.
