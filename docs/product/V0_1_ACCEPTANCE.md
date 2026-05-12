# LaunchSaaS v0.1 Acceptance Criteria

## Brand

- [ ] 所有错误的 LaunchBase 产品称呼已替换为 LaunchSaaS
- [ ] 只在“基于 LaunchBase”语境中保留 LaunchBase
- [ ] README / metadata / env / footer / navbar 统一为 LaunchSaaS

## Web

- [ ] 首页可访问
- [ ] Pricing 页面可访问
- [ ] Blog 页面可访问
- [ ] Changelog 页面可访问
- [ ] Legal 页面可访问
- [ ] 中英文切换正常

## Docs

- [ ] apps/docs 可本地启动
- [ ] apps/docs 可 build
- [ ] docs 首页可访问
- [ ] docs sidebar 正常
- [ ] docs nested routes 正常
- [ ] introduction.mdx 存在
- [ ] introduction.zh.mdx 存在
- [ ] getting-started 文档存在
- [ ] configuration 文档存在
- [ ] auth 文档存在
- [ ] billing 文档存在
- [ ] credits 文档存在
- [ ] trigger 文档存在
- [ ] deployment 文档存在
- [ ] meta.json / meta.zh.json 生效

## Config

- [ ] packages/config 存在
- [ ] websiteConfig 生效
- [ ] navbarConfig 生效
- [ ] footerConfig 生效
- [ ] priceConfig 生效
- [ ] creditsConfig 生效
- [ ] docsConfig 生效

## Auth

- [ ] 注册成功
- [ ] 登录成功
- [ ] OAuth 登录成功
- [ ] 邮箱验证正常
- [ ] 忘记密码正常
- [ ] 封禁用户不可登录

## Billing

- [ ] Stripe Checkout 创建成功
- [ ] Stripe Customer Portal 创建成功
- [ ] Stripe webhook 签名校验成功
- [ ] Stripe webhook 幂等成功
- [ ] 订阅状态同步成功

## Credits

- [ ] 注册赠送积分成功
- [ ] 订阅积分发放成功
- [ ] 积分购买发放成功
- [ ] 积分消耗成功
- [ ] 积分过期成功
- [ ] 不允许负余额

## Worker

- [ ] apps/worker 可本地运行
- [ ] Trigger.dev queues 已预定义
- [ ] credits.expireCredits 可执行
- [ ] billing.syncStripeSubscriptions 可执行
- [ ] failed webhook retry 可执行

## API Keys

- [ ] 创建 API Key 成功
- [ ] 完整 Key 只展示一次
- [ ] 数据库只存 hash
- [ ] revoke 后立即失效
- [ ] 服务端 verify 正常

## Engineering

- [ ] pnpm lint 通过
- [ ] pnpm typecheck 通过
- [ ] pnpm build 通过
- [ ] pnpm build:docs 通过
- [ ] pnpm trigger:dev 可运行
- [ ] 无 Biome
- [ ] 无 OpenTelemetry
- [ ] 无 Mastra
- [ ] 无 assistant-ui
