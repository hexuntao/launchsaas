# Web App Guidelines

## Responsibility

`apps/web` is the LaunchSaaS product app. It owns marketing routes, auth routes, dashboard routes, API route handlers, app metadata, auth route mounting, RPC route mounting, Sentry instrumentation, and browser entrypoints that compose shared packages.

## v0.1 Route Boundaries

- Marketing routes live in the web app and cover the public SaaS product surface.
- Auth routes live in the web app and compose `@repo/auth`.
- Dashboard routes live in the web app and compose shared package behavior.
- API route handlers live in `src/app/api/*`.
- API route handlers must not live under `[locale]`, `[lang]`, or any localized route group.
- Stripe webhooks, upload handlers, API key verification, auth callbacks, and RPC handlers need stable non-localized URLs.

## Allowed Changes

- App Router pages, layouts, metadata, loading/error UI, and route handlers in `src/app`.
- Web-only middleware/proxy behavior in `src/proxy.ts`.
- Web app env examples in `.env.example`.
- App-level Next.js and Sentry config when required by the task.

## Forbidden Changes

- Do not define shared UI primitives here; use `packages/ui`.
- Do not create database clients here; use `@repo/db`.
- Do not duplicate auth, telemetry, security, analytics, or RPC package logic.
- Do not put shared business logic in `apps/web`; move it into the owning `packages/*` boundary.
- Do not directly import `@radix-ui/*`.
- Do not add raw shadcn components as web business dependencies.
- Do not hard-code production secrets or real deployment URLs.

## Dependency Boundaries

- May import from `@repo/auth`, `@repo/rpc`, `@repo/security`, `@repo/telemetry`, `@repo/analytics`, and `@repo/ui`.
- Must not be imported by any `packages/*` package.
- Keep route handlers thin; shared behavior belongs in packages.
- UI must use `@repo/ui` or app-local composition. Do not bypass the shared UI boundary for reusable primitives.
- New shared modules for billing, credits, API keys, storage, newsletter, or admin behavior belong in future dedicated packages, not directly in the app.

## Common Commands

- `pnpm web:dev`
- `pnpm web:build`
- `pnpm --filter web typecheck`

## Validation

- Run `pnpm --filter web typecheck` for web-only TypeScript changes.
- Run `pnpm web:build` for route, metadata, env, or Next.js config changes.
- Run root `pnpm lint && pnpm typecheck && pnpm build` before merging code changes.

## Check Before Editing

- `apps/web/package.json`
- `apps/web/next.config.ts`
- `apps/web/src/app/layout.tsx`
- `apps/web/src/proxy.ts`
- `apps/web/.env.example`
- Relevant `@repo/*` package files for imported behavior.
