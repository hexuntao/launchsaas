# LaunchSaaS v0.1 Architecture Boundaries

## Product Lineage

LaunchSaaS is the current product: a production-grade SaaS starter built on LaunchBase.

LaunchBase is the engineering foundation. LaunchBase is derived from upstream [`stack-found/vazen`](https://github.com/stack-found/vazen), so LaunchSaaS must keep both the LaunchBase foundation note and Vazen upstream attribution visible in README, NOTICE, license notes, docs, and upstream sync workflows.

MkSaaS is only a product capability and docs-organization reference. Do not copy MkSaaS code, dependency choices, route structure, or UI implementation.

## App Ownership

- `apps/web` owns the LaunchSaaS product app: marketing routes, auth routes, dashboard routes, API route handlers, app metadata, app-level middleware/proxy behavior, and browser composition of shared packages.
- `apps/docs` owns the LaunchSaaS docs product: Fumadocs, MDX content, sidebar metadata, localized docs structure, docs layout, docs-local UI composition, and docs deployment readiness.
- `apps/worker` is the future Trigger.dev app. When the dedicated worker TASK creates it, it owns Trigger.dev tasks, queues, schedules, and worker deployment configuration.

`apps/docs` is a first-class runnable app, not a Markdown appendix. Future docs work must preserve local dev, build, navigation, nested routes, table of contents, code blocks, and English/Simplified Chinese structure.

## Package Ownership

- `packages/ui` owns shared UI primitives, styles, fonts, hooks, and UI utilities. It may use Base UI internally and must stay presentation-focused.
- `packages/auth` owns Better Auth server/client setup and may depend on `@repo/db` and `@repo/redis`.
- `packages/db` owns Drizzle schema, database client setup, migrations config, and database exports.
- `packages/redis` owns Upstash Redis clients and rate limiting helpers.
- `packages/rpc` owns oRPC context, router exports, and server API contracts.
- `packages/security` owns security headers and CSP configuration.
- `packages/analytics` owns PostHog browser analytics integration.
- `packages/telemetry` owns Sentry and Evlog integration.
- `packages/email` owns React Email templates and email export boundaries.

Apps may import from `@repo/*`. Shared packages must not import from `apps/*`.

## Web Route Boundary

Use stable, non-localized API route paths:

```txt
apps/web/src/app/api/*
```

Do not place API route handlers under `[locale]`, `[lang]`, or any localized route group. Stripe webhooks, upload APIs, API key verification, auth callbacks, and RPC handlers must not depend on locale-prefixed URLs.

Localized UI routes may live under the existing locale route structure. Runtime API handlers do not.

## UI Boundary

LaunchSaaS UI must use `@repo/ui`, Base UI through `@repo/ui`, or app-local composition for app-specific layouts. Do not directly import `@radix-ui/*` from apps or business packages. Do not add raw shadcn components as business dependencies.

Reusable primitives belong in `packages/ui`. Product-specific screens and composition stay in the owning app unless another app needs the same abstraction.

## Future v0.1 Boundaries

`packages/config` will be the configuration center when TASK-002 creates it. It should own website, navbar, footer, sidebar, social, features, auth, billing, price, credits, storage, newsletter, docs, and routes configuration.

Future business packages should follow these boundaries:

- `packages/billing`: Stripe provider, checkout, portal, webhook, subscription, invoice, and billing types.
- `packages/credits`: ledger, grants, consumption, refunds, expiration, balances, packages, and credit types.
- `packages/api-keys`: API key creation, hashing, one-time reveal, listing, revoke, verify, and last-used updates.
- `packages/storage`: S3-compatible/R2 provider, signed upload URLs, public URLs, deletion, validation, and file asset helpers.
- `packages/newsletter`: subscription, unsubscribe, contact sync, and newsletter state.
- `packages/admin`: admin-only service helpers and audit-oriented operations if the user management TASK establishes the package.

`apps/worker` should call shared package server APIs for jobs. Worker code should orchestrate Trigger.dev tasks, not duplicate billing, credits, email, storage, or newsletter business logic.

## Tooling Boundary

Formatting and linting remain `oxfmt` and `oxlint`. Do not introduce Biome.

Do not introduce OpenTelemetry as a LaunchSaaS v0.1 stack choice. Existing transitive lockfile mentions from framework or vendor packages are dependency graph facts, not approval to wire OpenTelemetry into app code.

Do not introduce Mastra or assistant-ui in v0.1.

## Non-Goals

TASK-001 does not implement billing, credits, Trigger.dev worker, API keys, user management, storage, newsletter, schema changes, route skeletons, CI changes, dependency changes, or migrations.

v0.1 also does not include AI agent/RAG features, complex multi-tenant workspaces, organization/team collaboration, affiliate systems, multiple theme templates, cron-job.org, Cloudflare D1, or deep visual polish beyond the page scope assigned by future TASKs.
