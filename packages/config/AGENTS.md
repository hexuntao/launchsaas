# Config Package Guidelines

## Responsibility

`packages/config` owns LaunchSaaS product configuration for website metadata, navigation, footer, sidebar, social links, feature flags, auth, billing, pricing, credits, storage, newsletter, docs, and route defaults.

## Allowed Changes

- Static configuration objects under `src`.
- Public config types exported from `src/types.ts`.
- Package exports in `package.json`.
- Configuration defaults that are consumed by apps or documented product behavior.

## Forbidden Changes

- Do not implement billing processors, credits ledgers, storage providers, newsletter providers, or auth runtime behavior here.
- Do not read environment variables or secrets from this package.
- Do not import from `apps/*`.
- Do not import database, auth, RPC, telemetry, analytics, security, or UI runtime code.
- Do not expose routes for future features unless the corresponding feature flag is disabled by default.

## Dependency Boundaries

- This package should stay dependency-light and static.
- Apps may import config from `@repo/config`.
- Shared packages may import config only when the configuration is part of their public contract.
- Configuration must not depend on app-local dictionaries or route implementations.

## Common Commands

- `pnpm --filter @repo/config typecheck`
- `pnpm --filter @repo/config lint`

## Validation

- Run `pnpm --filter @repo/config typecheck` after config changes.
- Run affected app typechecks when web or docs consume changed config.
- Run root `pnpm lint`, `pnpm typecheck`, and `pnpm build` before handoff.

## Check Before Editing

- `packages/config/src/index.ts`
- `packages/config/src/features.ts`
- `packages/config/src/routes.ts`
- Current consumers in `apps/web` and `apps/docs`
