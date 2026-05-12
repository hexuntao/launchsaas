# LaunchSaaS Rename Report

## 扫描关键词

本次扫描使用：

```bash
rg --hidden -n -S "LaunchBase|launchbase|launch-base|Launch Base|LAUNCHBASE|Vazen|vazen|stack-found|stackfound" . -g '!node_modules' -g '!.git' -g '!.next' -g '!dist' -g '!coverage'
```

关键词：

- `LaunchBase`
- `launchbase`
- `launch-base`
- `Launch Base`
- `LAUNCHBASE`
- `Vazen`
- `vazen`
- `stack-found`
- `stackfound`

## 已替换内容

- 根 README 已改为 LaunchSaaS 当前产品说明，描述为 `Production-grade SaaS starter built on LaunchBase`。
- 根 `package.json` 的私有 workspace 名称改为 `launchsaas`，并补充产品 description。
- `apps/web` metadata、首页文案、logo alt/title、auth app name、cookie prefix、dev origin、portless name、登录页文案、e2e 品牌断言已改为 LaunchSaaS。
- `apps/docs` metadata、docs home、navbar title、OG site name、portless name、dev origin、docs README、docs 内容中的当前产品称呼已改为 LaunchSaaS。
- `.env.example`、`apps/web/.env.example`、`packages/db/.env.example`、`packages/redis/.env.example`、`docker-compose.yml` 的本地 DB/token/container/network 命名已改为 `launchsaas`。
- package README 中把当前项目称为 LaunchBase 的描述已改为 LaunchSaaS。
- `github.svg`、web logo/icon、docs icon/home SVG 的可见品牌和辅助文本已改为 LaunchSaaS。
- `AGENTS.md` 和局部 `AGENTS.md` 已更新为 LaunchSaaS 当前项目身份，同时保留 LaunchBase / Vazen 来源约束。
- `README.zh-CN.md` 已更新主要品牌、dev host、env 示例和来源说明。

## 保留 LaunchBase 的原因

- `docs/product/LAUNCHSAAS_V0_1_PRD.md` 中的 LaunchBase 是 PRD 明确要求的基础工程上下文。
- `README.md`、`README.zh-CN.md`、`AGENTS.md`、`NOTICE.md`、`docs/github-automation.md`、docs introduction / AI workflow 中保留 LaunchBase，用于说明 LaunchSaaS built on LaunchBase。
- `LICENSE` 中的 `LaunchBase contributors` 是已有许可/署名信息，未删除。

## 未处理 / 需要人工确认

- `packages/ui/src/fonts/local/commitmono-vazen`、`commitMonoVazen` 和 `CommitMonoVazen.woff2` 是字体资产/导出名，属于技术来源命名；本次未重命名，避免破坏 import path。
- `vazen` upstream remote 当前未在本地 `git remote -v` 中配置；`docs/github-automation.md` 已改为“如配置 upstream remotes”的说明。
- `pnpm build:docs` 不是当前根 `package.json` 脚本；当前可用脚本是 `pnpm docs:build`。
- `pnpm trigger:dev` 目前不可用，因为 `apps/worker` 尚未实现；这属于后续 TASK-009 范围。
- 如果本地已有旧 Docker volume，PostgreSQL 可能仍只包含旧的 `launchbase_db`；本次未删除 volume 或迁移本地数据。

## 验证结果

- `pnpm lint`: passed. oxlint reported 0 warnings and 0 errors.
- `pnpm typecheck`: passed. Docs route type generation and Fumadocs MDX generation completed successfully.
- `pnpm build`: passed. `web` and `docs` built successfully.
- `pnpm docs:build`: passed. This is the current root script for the docs app.
- `pnpm build:docs`: not available as a root script; use `pnpm docs:build`.
- `pnpm trigger:dev`: not available yet because `apps/worker` has not been implemented in TASK-000.
- Final brand scan passed with only explained source-context hits: LaunchBase foundation notes, Vazen upstream attribution, PRD context, LICENSE attribution, this report, and `commitmono-vazen` font asset names.
