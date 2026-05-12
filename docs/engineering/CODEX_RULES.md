# LaunchSaaS v0.1 Codex Rules

## Startup Reads

Before starting any v0.1 TASK thread, read:

1. Root `AGENTS.md`
2. The nearest local `AGENTS.md` for every app or package being edited
3. `docs/product/LAUNCHSAAS_V0_1_PRD.md`
4. `docs/product/V0_1_DEVELOPMENT_PLAN.md`
5. The active TASK section in `docs/product/V0_1_TASK_BREAKDOWN.md`
6. `docs/product/V0_1_ACCEPTANCE.md`
7. `docs/engineering/ARCHITECTURE.md`
8. This file

For web visual work, also read `apps/web/DESIGN.md`. For attribution or upstream sync changes, also read `NOTICE.md`, `LICENSE`, and `docs/github-automation.md`.

## TASK Execution Rules

- Execute only the active TASK scope.
- Do not pre-implement later TASKs.
- Do not convert future requirements into runtime behavior unless the active TASK explicitly asks for it.
- Keep changes minimal and aligned with the existing repository patterns.
- Read existing code before editing it.
- Preserve LaunchSaaS as the current product identity.
- Preserve LaunchBase foundation notes and Vazen upstream attribution.

If a new app or package is created, create a local `AGENTS.md` in the same TASK. The local file must define ownership, allowed changes, forbidden changes, dependency boundaries, common commands, validation, and files to check before editing.

## Forbidden Items

Do not introduce:

- Biome
- OpenTelemetry as a LaunchSaaS v0.1 stack choice
- Mastra
- assistant-ui
- direct app or business imports from `@radix-ui/*`
- raw shadcn components as business dependencies
- cron-job.org
- Cloudflare D1
- business logic for future TASKs

Existing transitive lockfile mentions are not a reason to add imports, config, env keys, scripts, docs, or runtime wiring for a forbidden item.

## Architecture Rules

- UI goes through `@repo/ui`, Base UI through `@repo/ui`, or app-local composition.
- API route handlers live under `apps/web/src/app/api/*`.
- API route handlers must not live under `[locale]`, `[lang]`, or any localized route group.
- Shared logic belongs in `packages/*`, not directly in apps.
- `apps/docs` is a runnable docs app and owns Fumadocs, MDX, sidebar metadata, localized structure, and docs layout.
- `apps/worker` owns future Trigger.dev tasks and queues.
- Formatting and linting remain `oxfmt` and `oxlint`.

## Validation Rules

Choose the narrowest useful command while working, then run the TASK-required commands before handoff.

- Web-only TypeScript changes: `pnpm --filter web typecheck`
- Web route, metadata, env, or Next.js config changes: `pnpm web:build`
- Docs content, navigation, source, or layout changes: `pnpm --filter docs typecheck` and `pnpm docs:build`
- Shared package changes: run that package's typecheck or lint command if available
- TASK-001 handoff: `pnpm lint`, `pnpm typecheck`, and `pnpm build`

Do not run database migrations without explicit approval. Do not claim a command passed unless it was actually run in the current task. If a command fails, report the failing command, the concrete failure reason, and whether it appears caused by the current changes or pre-existing state.

## Uncertainty Handling

If uncertainty is about repository facts, inspect files first. If uncertainty is about product intent and materially changes behavior, stop and ask before editing. If a requested change conflicts with root or local `AGENTS.md`, raise the conflict before editing.

When a later module is referenced by docs but not implemented yet, describe it as planned or future scope. Do not create placeholders that pretend the feature works.

## No Fake Verification

Never fabricate validation results, screenshots, logs, routes, env keys, migrations, or feature behavior. If a validation command is unavailable, state that it is unavailable and why.
