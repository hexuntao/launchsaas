# LaunchSaaS v0.1 Development Plan

## 目标

把 LaunchSaaS 从基于 LaunchBase 的工程 starter 推进到可真实启动、部署、支付、运行后台任务，并带有独立 docs 站点的 SaaS 模板。v0.1 的定义是 SaaS Core + Docs Site Foundation，不是单纯的 web app 加几份 Markdown。

## 前置约束

- 当前产品名统一为 `LaunchSaaS`，描述统一为 `Production-grade SaaS starter built on LaunchBase`。
- LaunchBase 是工程基础，Vazen 是 LaunchBase 的上游来源；来源说明必须保留。
- 不引入 Biome、OpenTelemetry、Mastra、assistant-ui。
- 不直接引入 `@radix-ui/*` 作为业务依赖，不新增原始 shadcn 组件作为业务依赖。
- UI 走现有 LaunchBase / `@repo/ui` / Base UI 边界。
- 格式化与 lint 继续使用 oxfmt / oxlint。
- API 路由不得放入 `[locale]` 下。
- `apps/docs` 是 v0.1 一等公民，必须是可运行站点。

## 阶段划分

每个 Phase 都可以拆成单独 Codex 线程执行。Phase 内必须先读对应 `AGENTS.md`、相关现有代码和 PRD，再做最小改动。除 Phase 0 外，后续阶段不得在同一任务里混入品牌替换。

## Phase 0: Brand Replacement & Planning

输入：`README.md`、`package.json`、根和局部 `AGENTS.md`、现有 web/docs metadata、env examples、`docs/product/LAUNCHSAAS_V0_1_PRD.md`。

输出：LaunchSaaS 品牌替换、保留 LaunchBase 来源说明、v0.1 plan、task breakdown、acceptance checklist、rename report。

涉及目录：根目录、`apps/web`、`apps/docs`、`packages/*` README/env、`docs/product`、`docs/engineering`。

验收标准：错误旧品牌称呼清理完成；剩余 LaunchBase 只出现在“built on LaunchBase / source attribution / PRD context / license”语境；`pnpm lint`、`pnpm typecheck`、`pnpm build` 执行并记录结果。

## Phase 1: Config Center

输入：PRD 6.1、现有 `packages/*` export 习惯、web/docs 当前文案和导航。

输出：`packages/config`，导出 `websiteConfig`、`featuresConfig`、`navbarConfig`、`footerConfig`、`priceConfig`、`creditsConfig`、`docsConfig`、`routesConfig` 等配置。

涉及目录：`packages/config`、`pnpm-workspace.yaml`、需要消费配置的 `apps/web` 和 `apps/docs`。

验收标准：修改 config 后 metadata、navbar、footer、pricing/credits mock data、docs link 生效；无新增禁用技术；`pnpm lint`、`pnpm typecheck`、`pnpm build` 通过。

## Phase 2: apps/web Route Skeleton

输入：PRD 5.2、现有 `apps/web/src/app` 路由、i18n helper、auth middleware/proxy。

输出：marketing、auth、dashboard、settings、billing、credits、api-keys、admin users 的路由骨架；API route handler 保持在 `src/app/api/*`，不进入 `[locale]`。

涉及目录：`apps/web/src/app`、`apps/web/src/components`、`apps/web/src/lib/i18n.ts`。

验收标准：首页、pricing、blog、changelog、legal、dashboard 骨架可访问；中文路径可访问；未登录 dashboard 访问策略不被削弱；无业务模块实现。

## Phase 3: apps/docs Site Foundation

输入：PRD 5.3 和第 7 章、现有 Fumadocs app、`apps/docs/AGENTS.md`。

输出：可运行 docs 站点、sidebar、MDX source、`meta.json`、`meta.zh.json`、中文/英文结构、核心文档页面。

涉及目录：`apps/docs/src/app`、`apps/docs/src/lib`、`apps/docs/content/docs`、`apps/docs/source.config.ts`、`apps/docs/package.json`。

验收标准：`pnpm docs:dev` 可启动；`pnpm docs:build` 通过；docs 首页、nested routes、sidebar、TOC、frontmatter、代码块、中英文内容结构正常。

## Phase 4: Database Schema

输入：PRD 第 8 章、`packages/db/AGENTS.md`、现有 Drizzle schema。

输出：billing、credits、api keys、newsletter、storage、admin/audit、notification schema 和导出。

涉及目录：`packages/db/src/schema`、`packages/db/src/schema/index.ts`、`packages/db/SCHEMA.md`。

验收标准：schema 类型导出稳定；不运行 migration，除非单独获得批准；`pnpm --filter @repo/db typecheck`、根 `pnpm typecheck` 通过。

## Phase 5: Auth Enhancement

输入：PRD 6.3、现有 Better Auth 配置、web auth 页面和 middleware。

输出：邮箱密码、Google/GitHub OAuth、邮箱验证、忘记密码、登录后跳转、封禁用户阻止登录的 SaaS auth flow。

涉及目录：`packages/auth`、`packages/db/src/schema/auth.ts`、`apps/web/src/app/(auth)`、`apps/web/src/proxy.ts`。

验收标准：注册/登录/OAuth/验证/忘记密码/封禁用户场景可验证；不削弱 secure cookie、session 和 admin 保护。

## Phase 6: Billing / Stripe

输入：PRD 6.5、Stripe webhook 约束、Phase 4 schema、Phase 5 auth。

输出：`packages/billing`，Checkout、Customer Portal、Webhook、subscription/invoice sync、webhook idempotency。

涉及目录：`packages/billing`、`packages/db`、`apps/web/src/app/api/webhooks/stripe`、dashboard billing routes。

验收标准：webhook 签名校验成功；重复事件跳过；订阅状态以 webhook 为准；支付成功后只触发幂等 credits grant。

## Phase 7: Credits Ledger

输入：PRD 6.6、Phase 4 schema、Phase 6 billing events。

输出：`packages/credits` 账本模型，grant、consume、refund、expire、balance、idempotencyKey。

涉及目录：`packages/credits`、`packages/db/src/schema`、dashboard credits routes。

验收标准：注册赠送、订阅发放、购买发放、消耗、过期、余额查询可验证；不允许负余额；禁止直接改 `user.credits`。

## Phase 8: Trigger.dev Worker

输入：PRD 5.4 和 6.7、Phase 6/7 服务函数。

输出：`apps/worker`，Trigger.dev queues、credits/billing/email/newsletter/storage/notification tasks。

涉及目录：`apps/worker`、`packages/credits`、`packages/billing`、`packages/email`。

验收标准：`pnpm trigger:dev` 可运行；queues 预定义；scheduled tasks 有 timezone、TTL、idempotencyKey；生产环境不依赖 cron-job.org。

## Phase 9: User Management

输入：PRD 6.9、Phase 4 admin schema、Phase 5 auth/admin role。

输出：管理员用户列表、详情、搜索、分页、排序、封禁/解封、角色更新、audit log。

涉及目录：`apps/web/src/app/[locale]/(dashboard)/dashboard/admin/users`、`packages/rpc`、`packages/db`。

验收标准：admin 权限校验在服务端生效；用户操作写入 audit log；普通用户不可访问 admin routes。

## Phase 10: API Keys

输入：PRD 6.8、Phase 4 schema、dashboard auth。

输出：`packages/api-keys`，create/list/revoke/verify、one-time reveal、hash storage、lastUsedAt update。

涉及目录：`packages/api-keys`、`packages/db`、`apps/web/src/app/api/apikey`、dashboard API key routes。

验收标准：完整 key 只展示一次；数据库只存 hash；revoke 后立即失效；verify 服务端可用。

## Phase 11: Email / Newsletter

输入：PRD 6.10、现有 `packages/email`、auth/billing/credits 事件。

输出：交易邮件模板和 newsletter 订阅/取消订阅流程。

涉及目录：`packages/email`、`packages/newsletter`、`apps/web` marketing/blog/dashboard routes。

验收标准：模板可 typecheck；不在 build/test 中发送真实邮件；newsletter 状态可展示和变更。

## Phase 12: Storage / R2

输入：PRD 6.11、Phase 4 file_asset schema。

输出：`packages/storage`，S3-compatible/R2 provider、signed upload URL、avatar upload、delete/public URL、orphan cleanup。

涉及目录：`packages/storage`、`packages/db`、`apps/web/src/app/api/upload`、dashboard settings。

验收标准：文件大小和 MIME type 限制生效；生产 secret 不泄漏；orphan cleanup 交给 worker。

## Phase 13: Marketing / Blog / Legal / Changelog

输入：PRD 6.2、Phase 1 config、Phase 3 docs structure。

输出：首页、pricing、blog、blog detail、changelog、about、contact、waitlist、privacy、terms 基础页面和内容目录。

涉及目录：`apps/web/src/app/[locale]/(marketing)`、`apps/web/content`、`packages/config`。

验收标准：营销页面中英文可访问；从 config 读取导航/footer/pricing；不做深度视觉 polish，不引入新 UI 栈。

## Phase 14: Deployment Docs & Smoke Test

输入：所有前序 Phase 输出、PRD 第 13 章验收标准。

输出：Vercel web/docs、Trigger.dev worker、Stripe webhook、database、R2、environment checklist、smoke test 和 release checklist。

涉及目录：`apps/docs/content/docs/deployment`、`docs/testing`、`e2e/*`、root README。

验收标准：`pnpm lint`、`pnpm typecheck`、`pnpm build`、`pnpm docs:build`、`pnpm trigger:dev` 的可执行状态被验证；缺失能力必须明确标注。

## 依赖关系

Phase 0 是所有后续任务的前置。Phase 1 建立配置中心后，Phase 2、Phase 3、Phase 13 可以消费统一配置。Phase 4 是 Phase 6、7、9、10、11、12 的前置。Phase 6 依赖 Phase 4/5，Phase 7 依赖 Phase 4/6，Phase 8 依赖 Phase 6/7 的服务函数。Phase 14 必须最后执行。

## 并行开发建议

Phase 2 和 Phase 3 可以并行，但必须共享 Phase 1 的 config 契约。Phase 6 和 Phase 7 不能完全并行，因为 credits grant 依赖 billing event contract。Phase 9、10、11、12 可以在 Phase 4/5 完成后并行，写入范围需要互不重叠。Phase 13 可以在核心 schema 稳定前开始，但不能伪造未完成的 billing/credits 能力。

## 风险点

- API route 误放入 `[locale]` 会破坏 Stripe webhook、upload 和 API key verify 的稳定 URL。
- 直接依赖 Radix/shadcn 会绕过 `@repo/ui` 边界。
- Billing webhook 如果缺少幂等，会导致重复发放积分。
- Credits 如果不用账本模型，会丢失审计能力并产生负余额风险。
- Docs 如果只写 Markdown 而不是可运行站点，会违反 v0.1 产品定义。
- Env 示例如果加入代码未读取的 key，会违反仓库 env 规则。

## 验收方式

每个 Phase 交付时至少运行相关 package/app typecheck。涉及路由、metadata、Fumadocs、Next.js config、shared package export 的任务必须运行根 `pnpm lint`、`pnpm typecheck`、`pnpm build`。最终 v0.1 还必须通过 `docs/product/V0_1_ACCEPTANCE.md` 中的 checklist，并对不可用命令给出明确原因。
