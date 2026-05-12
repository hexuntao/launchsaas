# Docs App Guidelines

## Responsibility

`apps/docs` is the LaunchSaaS docs product and a first-class runnable app. It owns Fumadocs configuration, MDX content, docs metadata, docs navigation, localized docs structure, docs layout, and documentation-specific UI composition.

Docs are part of the v0.1 product surface, not a Markdown appendix. Keep the app runnable, buildable, navigable, and ready for deployment.

## Allowed Changes

- Documentation content under `content/docs`.
- Docs app pages, layout, metadata, search, and shared layout options.
- Fumadocs and Next.js docs app config.
- Sidebar and docs grouping through `meta.json`, `meta.zh.json`, and localized content structure.
- English and Simplified Chinese docs structure, including MDX frontmatter and mirrored navigation where the task requires it.
- Static docs assets under `public`.

## Forbidden Changes

- Do not document env keys that are not present in code.
- Do not remove LaunchBase foundation notes or upstream `stack-found/vazen` attribution from sync or license documentation.
- Do not describe LaunchSaaS as a direct MkSaaS copy; MkSaaS is only a product capability and docs-organization reference.
- Do not put product app logic in the docs app.
- Do not duplicate shared UI components from `packages/ui`.

## Dependency Boundaries

- May import `@repo/ui` and docs-local components.
- Must not import `apps/web`.
- Shared documentation helpers should stay local unless another app needs them.
- Fumadocs source configuration, MDX collections, sidebar metadata, docs layout, docs search route, and docs-local components are owned by `apps/docs`.

## Common Commands

- `pnpm docs:dev`
- `pnpm docs:build`
- `pnpm --filter docs typecheck`

## Validation

- Run `pnpm --filter docs typecheck` after MDX, source, or layout changes.
- Run `pnpm docs:build` for navigation, content, metadata, or Fumadocs changes.
- Run root `pnpm lint && pnpm typecheck && pnpm build` before merging code changes.

## Check Before Editing

- `apps/docs/source.config.ts`
- `apps/docs/src/app/layout.tsx`
- `apps/docs/src/lib/layout.shared.tsx`
- `apps/docs/content/docs/meta.json`
- Related files under `apps/docs/content/docs`.
