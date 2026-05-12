# LaunchSaaS v0.1 Task Breakdown

## TASK-001: Product Boundaries & Architecture Docs

### Goal

Codify LaunchSaaS v0.1 scope, package boundaries, architecture decisions, and forbidden technology choices before implementation starts.

### Scope

Update product/engineering docs that explain LaunchSaaS as a SaaS starter built on LaunchBase, define module ownership, and record API route, UI, docs, worker, and validation rules.

### Out of Scope

No runtime feature implementation, no schema changes, no route implementation, no dependency installation.

### Files / Directories

`docs/product/LAUNCHSAAS_V0_1_PRD.md`, `docs/product/V0_1_DEVELOPMENT_PLAN.md`, `docs/product/V0_1_TASK_BREAKDOWN.md`, `docs/product/V0_1_ACCEPTANCE.md`, `docs/engineering/*`, root `AGENTS.md`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Architecture docs distinguish LaunchSaaS, LaunchBase, and Vazen. Forbidden items are explicit. Future Codex tasks can be executed without rereading the full PRD.

### Validation Commands

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## TASK-002: packages/config

### Goal

Create the shared configuration center that lets new SaaS projects customize product defaults without editing core app code.

### Scope

Add `packages/config` with website, features, navbar, footer, sidebar, social, price, credits, auth, billing, storage, newsletter, docs, and routes exports.

### Out of Scope

No billing processor, no credits ledger, no storage provider, no newsletter provider, no direct UI dependency changes.

### Files / Directories

`packages/config/package.json`, `packages/config/src/*.ts`, `packages/config/src/*.tsx`, `packages/config/AGENTS.md`, `pnpm-workspace.yaml`, consumers in `apps/web` and `apps/docs`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

`websiteConfig`, `navbarConfig`, `footerConfig`, `priceConfig`, `creditsConfig`, and `docsConfig` are exported and consumed by app metadata/navigation where appropriate.

### Validation Commands

```bash
pnpm --filter @repo/config typecheck
pnpm lint
pnpm typecheck
pnpm build
```

## TASK-003: apps/web Route Skeleton

### Goal

Create the v0.1 web route skeleton for marketing, auth, dashboard, and API surfaces.

### Scope

Add route groups and placeholder pages for home, pricing, blog, changelog, legal, auth, dashboard, settings, billing, credits, api-keys, and admin users. Keep API route handlers outside `[locale]`.

### Out of Scope

No Stripe, credits, storage, newsletter, API key hashing, or user management business logic.

### Files / Directories

`apps/web/src/app`, `apps/web/src/components`, `apps/web/src/lib/i18n.ts`, `apps/web/src/proxy.ts`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Required routes render stable placeholders. API route paths are under `apps/web/src/app/api/*`, never under `[locale]`. Dashboard placeholders preserve auth redirect behavior.

### Validation Commands

```bash
pnpm --filter web typecheck
pnpm web:build
pnpm lint
```

## TASK-004: apps/docs Site Foundation

### Goal

Build the docs app as a first-class runnable product surface.

### Scope

Implement Fumadocs routing, source config, sidebar metadata, localized content structure, core docs pages, docs home, layout, TOC, and code block support.

### Out of Scope

No business feature implementation, no docs-only fake env keys, no copying MkSaaS source code.

### Files / Directories

`apps/docs/package.json`, `apps/docs/source.config.ts`, `apps/docs/src/app`, `apps/docs/src/lib`, `apps/docs/src/components`, `apps/docs/content/docs`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

`apps/docs` can run and build. `introduction.mdx`, `introduction.zh.mdx`, getting-started, configuration, core, worker, deployment, and codebase sections exist with matching `meta.json` / `meta.zh.json`.

### Validation Commands

```bash
pnpm --filter docs typecheck
pnpm docs:build
pnpm lint
```

## TASK-005: Database Schema

### Goal

Add SaaS v0.1 database schema while preserving `packages/db` ownership.

### Scope

Define billing, credits, API key, newsletter, storage, user ban, audit log, notification preference, and notification event schema.

### Out of Scope

No migrations without explicit approval. No business services in schema files.

### Files / Directories

`packages/db/src/schema`, `packages/db/src/schema/index.ts`, `packages/db/SCHEMA.md`, `packages/db/AGENTS.md`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Schema exports typecheck. Unique constraints support webhook idempotency and API key hash storage. Credits schema supports ledger transactions and no negative balance enforcement strategy.

### Validation Commands

```bash
pnpm --filter @repo/db typecheck
pnpm typecheck
```

## TASK-006: Auth Enhancement

### Goal

Complete SaaS-grade auth flows on top of Better Auth.

### Scope

Email/password sign-in and sign-up, Google/GitHub OAuth, verify email, forgot password, dashboard redirect, auth page redirect, banned user guard.

### Out of Scope

No billing, user management dashboard actions, team/workspace, or organization support.

### Files / Directories

`packages/auth`, `packages/db/src/schema/auth.ts`, `apps/web/src/app/(auth)`, `apps/web/src/proxy.ts`, `apps/web/.env.example`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Registration, login, OAuth, email verification, forgot password, and banned user login denial are verifiable. Secure cookie and session behavior is not weakened.

### Validation Commands

```bash
pnpm typecheck
pnpm web:build
pnpm lint
```

## TASK-007: Billing / Stripe

### Goal

Implement Stripe checkout, customer portal, webhook handling, and subscription sync.

### Scope

Add `packages/billing`, web API routes for Stripe webhook/checkout/portal, subscription and invoice sync, webhook event idempotency.

### Out of Scope

No credits ledger internals except calling an exported idempotent grant function. No frontend-only subscription state authority.

### Files / Directories

`packages/billing`, `packages/db/src/schema`, `apps/web/src/app/api/webhooks/stripe`, `apps/web/src/app/api/billing`, dashboard billing routes.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Checkout and portal URLs can be created. Webhook signature validation works. Duplicate Stripe events are skipped. Subscription state syncs from webhook events.

### Validation Commands

```bash
pnpm --filter @repo/billing typecheck
pnpm web:build
pnpm lint
pnpm typecheck
```

## TASK-008: Credits Ledger

### Goal

Implement a traceable credits ledger with idempotent grants and safe consumption.

### Scope

Add `packages/credits` with grant, consume, refund, expire, balance, package definitions, transaction types, and idempotency keys.

### Out of Scope

No direct mutable `user.credits` field, no worker implementation beyond exported functions callable by worker later.

### Files / Directories

`packages/credits`, `packages/db/src/schema`, dashboard credits routes, docs references.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Register grant, subscription grant, purchase grant, consume, refund, expire, and balance query are covered. Negative balance is rejected.

### Validation Commands

```bash
pnpm --filter @repo/credits typecheck
pnpm typecheck
pnpm lint
```

## TASK-009: Trigger.dev Worker

### Goal

Add `apps/worker` for Trigger.dev tasks and queues.

### Scope

Create worker package, trigger config, queues, credits tasks, billing tasks, email/newsletter tasks, storage cleanup, notification digest.

### Out of Scope

No cron-job.org, no web route workers, no business logic duplicated from packages.

### Files / Directories

`apps/worker/package.json`, `apps/worker/trigger.config.ts`, `apps/worker/trigger/*.ts`, root scripts.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

`billing`, `credits`, `email`, and `maintenance` queues are predefined. `credits.expireCredits`, `billing.syncStripeSubscriptions`, and failed webhook retry tasks can run locally.

### Validation Commands

```bash
pnpm --filter worker typecheck
pnpm trigger:dev
pnpm lint
pnpm build
```

## TASK-010: User Management

### Goal

Implement admin user management for v0.1.

### Scope

User list, search, pagination, sorting, detail view, Stripe customer/subscription display, credits/API key counts, ban/unban, role update, audit log.

### Out of Scope

No organization/workspace, no team collaboration, no multi-tenant permissions.

### Files / Directories

`apps/web/src/app/[locale]/dashboard/admin/users`, `apps/web/src/components/users`, `packages/rpc`, `packages/db`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Only admins can access user management. Mutations write audit log. Banned users cannot log in after ban.

### Validation Commands

```bash
pnpm --filter web typecheck
pnpm web:build
pnpm lint
```

## TASK-011: API Keys

### Goal

Implement API key management and verification.

### Scope

Create/list/revoke/verify API keys, one-time reveal, prefix and mask display, hash storage, lastUsedAt update, production-safe test behavior.

### Out of Scope

No public API product implementation beyond key verification primitives.

### Files / Directories

`packages/api-keys`, `packages/db/src/schema`, `apps/web/src/app/api/apikey`, dashboard API key routes.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Full key is shown once. Database stores hash only. Revoked keys fail immediately. Server verify updates lastUsedAt safely.

### Validation Commands

```bash
pnpm --filter @repo/api-keys typecheck
pnpm web:build
pnpm lint
pnpm typecheck
```

## TASK-012: Email / Newsletter

### Goal

Add transactional email templates and newsletter subscription foundation.

### Scope

Welcome, verify-email, forgot-password, payment-success, subscription updates, credits-granted, API key created, banned user, contact message, newsletter confirmation, subscribe/unsubscribe.

### Out of Scope

No real email sends during tests/build, no provider env keys before provider code reads them.

### Files / Directories

`packages/email`, `packages/newsletter`, `apps/web` marketing/blog/dashboard newsletter surfaces, env examples only for used keys.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Templates typecheck and render locally. Newsletter subscribe/unsubscribe and dashboard state are verifiable without sending real email in validation commands.

### Validation Commands

```bash
pnpm --filter @repo/email typecheck
pnpm typecheck
pnpm lint
```

## TASK-013: Storage / R2

### Goal

Implement S3-compatible storage with Cloudflare R2 as the default documented provider.

### Scope

Signed upload URL, avatar upload, delete file, public URL, file size limit, MIME type limit, orphan cleanup service function.

### Out of Scope

No direct client-side credentials, no worker task implementation except exported cleanup function.

### Files / Directories

`packages/storage`, `packages/db/src/schema`, `apps/web/src/app/api/upload`, dashboard settings routes, worker cleanup integration later.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Signed upload works with allowed MIME and size limits. File records are persisted. Delete and public URL helpers are typed and covered.

### Validation Commands

```bash
pnpm --filter @repo/storage typecheck
pnpm web:build
pnpm lint
pnpm typecheck
```

## TASK-014: Marketing / Blog / Legal / Changelog

### Goal

Complete v0.1 public content surfaces.

### Scope

Marketing homepage sections, pricing page, blog listing/detail, changelog, about, contact, waitlist, privacy, terms, i18n copy, config-driven navbar/footer.

### Out of Scope

No deep visual polish, no multiple theme templates, no fake billing/credits behavior.

### Files / Directories

`apps/web/src/app/[locale]/(marketing)`, `apps/web/src/components/marketing`, `apps/web/content`, `packages/config`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

All public routes load in English and Chinese. Navbar/footer/pricing content comes from config. Legal pages contain placeholder-safe but product-specific copy.

### Validation Commands

```bash
pnpm --filter web typecheck
pnpm web:build
pnpm lint
```

## TASK-015: Deployment Docs & Smoke Test

### Goal

Document and verify the full v0.1 deployment path.

### Scope

Vercel web/docs deployment, Trigger.dev deployment, Stripe webhook setup, database setup, R2 setup, environment checklist, smoke test, release checklist.

### Out of Scope

No weakening CI checks, no committing real secrets, no direct push to main.

### Files / Directories

`apps/docs/content/docs/deployment`, `docs/testing/SMOKE_TEST.md`, `docs/testing/RELEASE_CHECKLIST.md`, `e2e/*`, `README.md`.

### Implementation Notes

- Do not introduce Biome
- Do not introduce OpenTelemetry
- Do not introduce Mastra
- Do not introduce assistant-ui
- Do not directly import @radix-ui/*
- Use @repo/ui for base UI
- Keep oxfmt / oxlint
- Keep apps/worker for Trigger.dev tasks
- Keep apps/docs as a runnable docs app

### Acceptance Criteria

Deployment docs are complete enough for a new developer to deploy web, docs, worker, Stripe webhook, database, and R2. Smoke test checklist maps to `V0_1_ACCEPTANCE.md`.

### Validation Commands

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm docs:build
pnpm trigger:dev
```
