# LaunchSaaS 产品需求文档 PRD v0.1

## 0. 文档信息

```txt
产品名称：LaunchSaaS
版本：v0.1
文档类型：Product Requirements Document
阶段：MVP / SaaS Core Foundation
基础工程：LaunchBase
参考对象：MkSaaS 产品能力清单与文档站点结构
核心原则：能力参考，不复制代码
```

LaunchSaaS v0.1 的定位是：

> **基于 LaunchBase 的生产级 SaaS 模板，用 MkSaaS 的产品能力清单和文档组织方式做参考，但技术实现完全服从 LaunchBase。**

MkSaaS 文档站点本身具备完整的 docs 信息架构，包括 Introduction、Getting Started、Environment Setup、Configuration、Deployment、Integrations、Customization、Codebase 等分组，并且包含搜索、TOC、Copy Markdown、文档 sidebar 等典型文档站体验。LaunchSaaS v0.1 必须从一开始就把 `apps/docs` 当成产品主线，而不是只写几个 Markdown 文件。([MkSaaS][1])

---

# 1. 产品定位

## 1.1 一句话定位

LaunchSaaS 是一个基于 LaunchBase 的生产级 SaaS 启动模板，提供营销站、认证、支付、积分、后台任务、用户管理、API Key、邮件、存储、内容系统、文档站点和部署文档。

---

## 1.2 产品边界

LaunchSaaS 不是 MkSaaS 代码复刻。

```txt
MkSaaS = 能力清单参考 + 文档组织参考
LaunchBase = 工程基础
LaunchSaaS = 基于 LaunchBase 重做的 SaaS 产品模板
```

可以参考 MkSaaS：

```txt
1. SaaS 能力完整性
2. 配置驱动思想
3. Pricing / Credits / Auth / Billing / Docs / Blog / User Management / API Key 能力
4. 文档站点的信息架构
5. 文档 MDX 写作风格
6. Docs sidebar / meta.json / frontmatter / Next Steps 组织方式
```

不能照搬 MkSaaS：

```txt
1. 代码目录结构
2. UI 组件依赖
3. Radix / Shadcn 直接依赖方式
4. cron-job.org
5. AI 功能
6. OpenTelemetry
7. Biome
8. 具体源码实现
```

---

# 2. v0.1 产品目标

## 2.1 总目标

LaunchSaaS v0.1 要完成一个可真实启动、可真实部署、可真实支付、可真实运行后台任务，并且带有独立 docs 站点的生产级 SaaS 模板。

v0.1 完成后，应跑通：

```txt
用户访问营销首页
-> 查看 Pricing
-> 注册 / 登录
-> 进入 Dashboard
-> 创建 Stripe Checkout
-> Stripe Webhook 同步支付状态
-> 系统发放积分
-> 用户查看积分余额
-> 用户创建 API Key
-> Trigger.dev 执行后台任务
-> 管理员查看用户
-> 开发者访问 apps/docs 学习如何使用模板
```

---

## 2.2 v0.1 必须交付

```txt
1. SaaS Core 应用基础
2. Marketing 官网基础
3. Auth 认证系统
4. Stripe Billing
5. Credits 积分账本
6. Trigger.dev Worker
7. User Management
8. API Key 管理
9. Email / Newsletter
10. S3 / R2 Storage
11. Blog / Changelog / Legal 基础内容系统
12. 中英文 i18n
13. apps/docs 独立文档站点
14. MkSaaS 风格的 docs MDX 内容结构
15. Vercel + Trigger.dev 部署文档
16. .env.example SaaS 化重写
17. Smoke Test / Acceptance Criteria
```

---

## 2.3 v0.1 不做

```txt
1. 不做 Mastra
2. 不做 assistant-ui
3. 不做 AI Agent
4. 不做 RAG
5. 不做 Memory
6. 不做 MCP
7. 不做 OpenTelemetry
8. 不做 Biome
9. 不做 cron-job.org
10. 不做 Cloudflare D1
11. 不做复杂多租户
12. 不做 organization / workspace
13. 不做团队协作
14. 不做 affiliate 联盟系统
15. 不做漂亮模板的深度 polish
16. 不做多套主题模板
```

---

# 3. 目标用户

## 3.1 主要用户

```txt
1. 独立开发者
2. TypeScript 全栈工程师
3. 想快速启动 SaaS 产品的人
4. 想基于 LaunchBase 做商业化模板的人
5. 想复用 Auth / Billing / Credits / Worker / Docs 能力的人
```

---

## 3.2 用户核心诉求

```txt
1. 不想每次从 0 搭建 SaaS 基础设施
2. 希望开箱即有认证、支付、积分、邮件、存储、后台任务
3. 希望有清晰的配置中心
4. 希望有独立 docs 站点指导使用
5. 希望模板能部署到 Vercel
6. 希望后续可以扩展到 AI SaaS，但首版不引入 AI 复杂度
```

---

# 4. 产品原则

## 4.1 LaunchBase 优先

LaunchSaaS 必须服从 LaunchBase 的工程基础：

```txt
1. Turborepo Monorepo
2. pnpm workspace
3. apps/web
4. apps/docs
5. apps/worker
6. packages/*
7. @repo/ui
8. Base UI
9. oxfmt
10. oxlint
```

---

## 4.2 配置驱动

LaunchSaaS 必须有独立配置中心：

```txt
packages/config
```

配置范围：

```txt
1. website
2. navbar
3. footer
4. sidebar
5. social
6. features
7. auth
8. billing
9. price
10. credits
11. storage
12. newsletter
13. docs
14. routes
```

MkSaaS 的 websiteConfig 把 UI、metadata、features、auth、i18n、blog、docs、mail、newsletter、storage、payment、price、credits 等集中在一个配置入口；LaunchSaaS 要保留这种配置驱动思想，但实现位置改为 `packages/config`。([MkSaaS][2])

---

## 4.3 Docs 是产品，不是附录

LaunchSaaS v0.1 必须开发 `apps/docs`。

```txt
错误做法：
只写 README / Markdown 文件

正确做法：
apps/docs 是一个可运行、可部署、可导航、可搜索预留、可扩展的文档站点
```

MkSaaS 的 Docs 文档明确展示了文档系统结构、content/docs、app/[locale]/docs、source.config.ts、meta.json、`.zh.mdx` 多语言文件等组织方式；LaunchSaaS v0.1 必须参考这种文档站工程化结构。([MkSaaS][3])

---

# 5. Monorepo 信息架构

## 5.1 推荐结构

```txt
apps/
  web/
  docs/
  worker/

packages/
  config/
  ui/
  auth/
  db/
  email/
  rpc/
  security/
  billing/
  credits/
  storage/
  newsletter/
  notifications/
  api-keys/
  admin/
  content/

tooling/
  oxlint/
  oxfmt/
  typescript/

docs/
  product/
  engineering/
  testing/
```

---

## 5.2 apps/web 职责

`apps/web` 负责 SaaS 产品主站。

```txt
apps/web/
  app/
    api/
      webhooks/
        stripe/
      upload/
      apikey/

    [locale]/
      (marketing)/
        page.tsx
        pricing/
        blog/
        changelog/
        about/
        contact/
        waitlist/
        legal/

      (auth)/
        sign-in/
        sign-up/
        forgot-password/
        verify-email/

      (dashboard)/
        dashboard/
        settings/
        billing/
        credits/
        api-keys/
        admin/
          users/

  components/
    marketing/
    dashboard/
    billing/
    credits/
    users/
    api-keys/
    settings/

  content/
    blog/
    changelog/
    legal/
    pages/

  DESIGN.md
  AGENTS.md
```

注意：

```txt
API 路由不放在 [locale] 下。
```

原因：

```txt
1. Stripe webhook 不应该依赖 locale
2. upload API 不应该依赖 locale
3. API Key verify 不应该依赖 locale
4. 生产环境 webhook URL 更稳定
```

---

## 5.3 apps/docs 职责

`apps/docs` 是 LaunchSaaS 的独立文档站。

```txt
apps/docs/
  app/
    [locale]/
      docs/
        [[...slug]]/
          page.tsx
        layout.tsx
        loading.tsx
      page.tsx

  content/
    docs/

  components/
    docs/

  lib/
    source.ts
    i18n.ts

  source.config.ts
  next.config.ts
  package.json
  AGENTS.md
```

v0.1 要求：

```txt
1. docs 站点可本地启动
2. docs 站点可部署
3. 支持 sidebar
4. 支持 docs 首页
5. 支持 MDX
6. 支持 frontmatter
7. 支持 meta.json
8. 支持中英文内容结构
9. 支持代码块
10. 支持文档内链接
11. 支持 Next Steps 区块
12. 支持 Table of Contents
```

MkSaaS 文档使用 Fumadocs MDX，并通过 `source.config.ts` 定义 docs collection，内容目录为 `content/docs`，页面 frontmatter 包含 `title`、`description`、`icon` 等字段；LaunchSaaS docs 需要参考这种 MDX 内容规范。([MkSaaS][3])

---

## 5.4 apps/worker 职责

`apps/worker` 专门负责 Trigger.dev 后台任务。

```txt
apps/worker/
  trigger/
    queues.ts
    credits.ts
    billing.ts
    email.ts
    newsletter.ts
    storage.ts
    notifications.ts

  trigger.config.ts
  package.json
  AGENTS.md
```

Trigger.dev scheduled tasks 支持 declarative schedule、cron、timezone、TTL，开发环境需要 dev CLI 运行才会触发，生产/预发环境只触发当前部署版本中的任务；LaunchSaaS v0.1 必须按这个模型设计 worker。([trigger.dev][4])

---

# 6. v0.1 核心功能需求

## 6.1 packages/config

### 目标

让新 SaaS 项目优先通过配置完成初始化，而不是修改核心代码。

### 文件结构

```txt
packages/config/src/
  website.ts
  features.ts
  navbar.tsx
  footer.tsx
  sidebar.tsx
  social.ts
  price.ts
  credits.ts
  auth.ts
  billing.ts
  storage.ts
  newsletter.ts
  docs.ts
  routes.ts
  index.ts
```

### 必须支持

```txt
1. 修改产品名称
2. 修改描述
3. 修改 URL
4. 修改 logo
5. 修改 navbar
6. 修改 footer
7. 修改 pricing plans
8. 修改 credits packages
9. 开关 Blog
10. 开关 Docs
11. 开关 Credits
12. 开关 API Keys
13. 开关 Newsletter
14. 开关 Storage
15. 开关 User Management
```

### 验收标准

```txt
1. 修改 websiteConfig 后 metadata 生效
2. 修改 navbarConfig 后导航生效
3. 修改 footerConfig 后 footer 生效
4. 修改 priceConfig 后 pricing 页面生效
5. 修改 creditsConfig 后 credits 页面生效
6. 关闭 enableDocs 后 web 导航不展示 Docs
7. 关闭 enableBlog 后 web 导航不展示 Blog
```

---

## 6.2 Marketing 官网

### 页面

```txt
/
 /pricing
 /blog
 /blog/[slug]
 /changelog
 /about
 /contact
 /waitlist
 /legal/privacy
 /legal/terms
```

### 首页 v0.1 要求

```txt
1. Hero
2. Feature grid
3. SaaS infrastructure section
4. Billing / Credits section
5. Trigger.dev worker section
6. Docs site section
7. Pricing teaser
8. FAQ
9. CTA
```

### 设计风格

```txt
OpenAI Developers + Vercel + Linear
```

要求：

```txt
1. 简洁
2. 工程感
3. 大留白
4. 支持 light / dark
5. 不做传统 admin 风
6. 不做花哨模板站
```

---

## 6.3 Auth

### 页面

```txt
/sign-in
/sign-up
/forgot-password
/verify-email
```

### 能力

```txt
1. 邮箱密码登录
2. Google OAuth
3. GitHub OAuth
4. 邮箱验证
5. 忘记密码
6. 登录后进入 Dashboard
7. 未登录用户不可访问 Dashboard
8. 已登录用户访问 Auth 页面自动跳转 Dashboard
9. 被封禁用户不可登录
```

---

## 6.4 Dashboard

### 页面

```txt
/dashboard
/dashboard/settings
/dashboard/billing
/dashboard/credits
/dashboard/api-keys
/dashboard/admin/users
```

### Dashboard 首页

```txt
1. 当前计划
2. 当前订阅状态
3. 积分余额
4. 最近积分交易
5. API Key 数量
6. Newsletter 状态
7. 快捷操作
```

---

## 6.5 Billing / Stripe

### 新增包

```txt
packages/billing
```

### 文件结构

```txt
packages/billing/src/
  provider.ts
  stripe.ts
  checkout.ts
  portal.ts
  webhook.ts
  subscription.ts
  invoice.ts
  types.ts
```

### 能力

```txt
1. Stripe Checkout
2. Stripe Customer Portal
3. Stripe Webhook
4. Subscription sync
5. One-time payment
6. Invoice sync
7. Payment history
8. Billing customer mapping
9. Webhook idempotency
10. 支付成功后发放积分
```

### Webhook 事件

```txt
checkout.session.completed
invoice.paid
customer.subscription.created
customer.subscription.updated
customer.subscription.deleted
```

### 强制原则

```txt
1. 支付状态以 Stripe webhook 为准
2. 不信任前端 success URL
3. billing_webhook_event.stripeEventId 必须唯一
4. 重复 webhook event 直接跳过
5. 积分发放必须带 idempotencyKey
```

---

## 6.6 Credits 积分系统

### 新增包

```txt
packages/credits
```

### 文件结构

```txt
packages/credits/src/
  ledger.ts
  grant.ts
  consume.ts
  expire.ts
  balance.ts
  package.ts
  types.ts
```

### 能力

```txt
1. 注册赠送积分
2. 订阅赠送积分
3. 一次性购买积分包
4. 消耗积分
5. 退还积分
6. 积分过期
7. 管理员调整积分
8. 积分余额查询
9. 积分交易记录
10. 幂等发放
```

### 交易类型

```txt
grant_register
grant_subscription
grant_purchase
consume
refund
expire
adjust_admin
```

### 禁止

```txt
user.credits = user.credits - 10
```

必须使用账本模型。

---

## 6.7 Trigger.dev Worker

### 新增应用

```txt
apps/worker
```

### 队列

```ts
import { queue } from "@trigger.dev/sdk";

export const billingQueue = queue({
  name: "billing",
  concurrencyLimit: 3,
});

export const creditsQueue = queue({
  name: "credits",
  concurrencyLimit: 5,
});

export const emailQueue = queue({
  name: "email",
  concurrencyLimit: 10,
});

export const maintenanceQueue = queue({
  name: "maintenance",
  concurrencyLimit: 1,
});
```

Trigger.dev v4 的 custom queues 需要在代码中预先定义，不能像 v3 那样动态创建；LaunchSaaS v0.1 应从一开始就定义共享队列和并发限制。([trigger.dev][5])

### 任务清单

```txt
credits.distributeSubscriptionCredits
credits.expireCredits
billing.syncStripeSubscriptions
billing.retryFailedWebhookEvents
email.sendTransactionalEmail
newsletter.syncContacts
storage.cleanupOrphanFiles
notifications.sendDigest
```

### scheduled task 示例

```ts
import { schedules } from "@trigger.dev/sdk";
import { expireCredits } from "@repo/credits/server";
import { creditsQueue } from "./queues";

export const expireCreditsTask = schedules.task({
  id: "credits.expire",
  queue: creditsQueue,
  cron: {
    pattern: "0 3 * * *",
    timezone: "Asia/Tokyo",
    environments: ["PRODUCTION"],
  },
  ttl: "1h",
  run: async (payload) => {
    await expireCredits({
      scheduledAt: payload.timestamp,
      idempotencyKey: `credits.expire:${payload.timestamp.toISOString().slice(0, 10)}`,
    });
  },
});
```

---

## 6.8 API Key 管理

### 新增包

```txt
packages/api-keys
```

### Key 格式

```txt
ls_live_xxxxxxxxx
ls_test_xxxxxxxxx
```

### 数据库只存

```txt
id
userId
name
prefix
hash
lastUsedAt
expiresAt
revokedAt
createdAt
```

### 能力

```txt
1. 创建 API Key
2. 完整 key 只展示一次
3. 列表只展示 prefix + mask
4. 删除 / revoke
5. 服务端 verify
6. 更新 lastUsedAt
7. 生产环境默认关闭测试接口
```

---

## 6.9 User Management

### 页面

```txt
/dashboard/admin/users
/dashboard/admin/users/[id]
```

### 能力

```txt
1. 用户列表
2. 用户搜索
3. 分页
4. 排序
5. 查看用户详情
6. 查看 Stripe customerId
7. 查看订阅状态
8. 查看积分余额
9. 查看 API Key 数量
10. 封禁用户
11. 解封用户
12. 设置 admin / user
13. 写入 audit_log
```

---

## 6.10 Email / Newsletter

### 邮件模板

```txt
welcome
verify-email
forgot-password
payment-success
subscription-updated
subscription-canceled
credits-granted
api-key-created
user-banned
contact-message
newsletter-confirmation
```

### Newsletter 能力

```txt
1. 订阅
2. 取消订阅
3. 注册后自动订阅
4. Dashboard 展示订阅状态
5. Marketing / Blog 展示订阅入口
```

---

## 6.11 Storage / R2

### 新增包

```txt
packages/storage
```

### 首版 Provider

```txt
S3-compatible
默认 Cloudflare R2
```

### 能力

```txt
1. 上传头像
2. signed upload URL
3. 删除文件
4. 获取 public URL
5. 清理孤儿文件
6. 文件大小限制
7. MIME type 限制
```

---

# 7. apps/docs 产品需求

这是 v0.1 的重点修正。

## 7.1 docs 站点定位

`apps/docs` 是 LaunchSaaS 的开发者文档站点。

目标：

```txt
1. 让新开发者理解 LaunchSaaS 是什么
2. 让新开发者完成本地启动
3. 让新开发者完成配置修改
4. 让新开发者完成部署
5. 让新开发者理解 Auth / Billing / Credits / Trigger.dev 等模块
6. 为 v0.2 docs 产品化打基础
```

---

## 7.2 docs 站点基础能力

v0.1 必须支持：

```txt
1. 独立 apps/docs 应用
2. 独立 package.json
3. 独立 dev/build 脚本
4. 支持 MDX
5. 支持 frontmatter
6. 支持 meta.json
7. 支持 sidebar
8. 支持 nested docs
9. 支持 docs layout
10. 支持 table of contents
11. 支持 code blocks
12. 支持 callout 预留
13. 支持中英文文件结构
14. 支持 dark mode
15. 支持部署到 Vercel
```

---

## 7.3 docs 内容目录

参考 MkSaaS 的文档分组：Getting Started、Configuration、Integrations、Customization、Codebase 等；LaunchSaaS 需要保留这种读者友好的分层，但内容要换成 LaunchSaaS 自己的技术边界。([MkSaaS][1])

```txt
apps/docs/content/docs/
  meta.json
  meta.zh.json

  introduction.mdx
  introduction.zh.mdx

  getting-started/
    meta.json
    meta.zh.json
    quick-start.mdx
    quick-start.zh.mdx
    installation.mdx
    installation.zh.mdx
    environment.mdx
    environment.zh.mdx
    local-development.mdx
    local-development.zh.mdx

  configuration/
    meta.json
    meta.zh.json
    overview.mdx
    overview.zh.mdx
    website.mdx
    website.zh.mdx
    navbar.mdx
    navbar.zh.mdx
    footer.mdx
    footer.zh.mdx
    pricing.mdx
    pricing.zh.mdx
    credits.mdx
    credits.zh.mdx
    features.mdx
    features.zh.mdx
    docs.mdx
    docs.zh.mdx

  core/
    meta.json
    meta.zh.json
    auth.mdx
    auth.zh.mdx
    billing.mdx
    billing.zh.mdx
    credits.mdx
    credits.zh.mdx
    api-keys.mdx
    api-keys.zh.mdx
    user-management.mdx
    user-management.zh.mdx
    email.mdx
    email.zh.mdx
    storage.mdx
    storage.zh.mdx

  worker/
    meta.json
    meta.zh.json
    trigger-dev.mdx
    trigger-dev.zh.mdx
    queues.mdx
    queues.zh.mdx
    scheduled-tasks.mdx
    scheduled-tasks.zh.mdx
    deployment.mdx
    deployment.zh.mdx

  deployment/
    meta.json
    meta.zh.json
    vercel.mdx
    vercel.zh.mdx
    trigger-dev.mdx
    trigger-dev.zh.mdx
    stripe-webhook.mdx
    stripe-webhook.zh.mdx
    database.mdx
    database.zh.mdx
    r2-storage.mdx
    r2-storage.zh.mdx
    environment-checklist.mdx
    environment-checklist.zh.mdx

  codebase/
    meta.json
    meta.zh.json
    project-structure.mdx
    project-structure.zh.mdx
    formatting-linting.mdx
    formatting-linting.zh.mdx
    updating-launchbase.mdx
    updating-launchbase.zh.mdx
```

---

## 7.4 docs sidebar 结构

```json
{
  "title": "LaunchSaaS Docs",
  "description": "Documentation for LaunchSaaS",
  "root": true,
  "icon": "BookOpen",
  "pages": [
    "introduction",
    {
      "title": "Getting Started",
      "pages": [
        "getting-started/quick-start",
        "getting-started/installation",
        "getting-started/environment",
        "getting-started/local-development"
      ]
    },
    {
      "title": "Configuration",
      "pages": [
        "configuration/overview",
        "configuration/website",
        "configuration/navbar",
        "configuration/footer",
        "configuration/pricing",
        "configuration/credits",
        "configuration/features",
        "configuration/docs"
      ]
    },
    {
      "title": "Core",
      "pages": [
        "core/auth",
        "core/billing",
        "core/credits",
        "core/api-keys",
        "core/user-management",
        "core/email",
        "core/storage"
      ]
    },
    {
      "title": "Worker",
      "pages": ["worker/trigger-dev", "worker/queues", "worker/scheduled-tasks", "worker/deployment"]
    },
    {
      "title": "Deployment",
      "pages": [
        "deployment/vercel",
        "deployment/trigger-dev",
        "deployment/stripe-webhook",
        "deployment/database",
        "deployment/r2-storage",
        "deployment/environment-checklist"
      ]
    },
    {
      "title": "Codebase",
      "pages": ["codebase/project-structure", "codebase/formatting-linting", "codebase/updating-launchbase"]
    }
  ]
}
```

MkSaaS docs 使用 `meta.json` 组织 sidebar，并支持嵌套分组；LaunchSaaS v0.1 必须按同类方式组织 docs sidebar。([MkSaaS][3])

---

## 7.5 docs MDX 写作格式规范

LaunchSaaS docs 页面必须参考 MkSaaS 的 MDX 风格：

````mdx
---
title: Getting Started
description: Quick start guide for setting up your LaunchSaaS project
icon: Rocket
---

# Getting Started

This guide walks you through setting up LaunchSaaS locally.

## Prerequisites

Before you begin, make sure you have the following installed.

### Node.js

```bash
node --version
```
````

### pnpm

```bash
pnpm --version
```

## Quick Installation

### Clone the repository

```bash
git clone https://github.com/your-org/launchsaas.git
cd launchsaas
```

### Install dependencies

```bash
pnpm install
```

### Set up environment variables

```bash
cp .env.example .env
```

## Next Steps

- [Environment Setup](/docs/getting-started/environment)
- [Project Structure](/docs/codebase/project-structure)
- [Configuration](/docs/configuration/overview)

````

要求：

```txt
1. 每篇文档必须有 frontmatter
2. 每篇文档必须有清晰的 H1
3. 每篇文档必须有简介段
4. 配置类文档必须包含 Example
5. 集成类文档必须包含 Setup
6. 部署类文档必须包含 Checklist
7. 每篇文档底部必须有 Next Steps
8. 中英文文档必须文件结构一致
````

MkSaaS 文档示例中，新增文档页面使用 frontmatter，包括 `title`、`description`、`icon`，中文版本通过 `filename.zh.mdx` 对应；LaunchSaaS docs 应采用同样的文件命名与 frontmatter 风格。([MkSaaS][3])

---

## 7.6 v0.1 docs 必须完成的页面

### Introduction

```txt
1. What is LaunchSaaS?
2. LaunchBase vs LaunchSaaS
3. What is included?
4. What is not included?
5. Tech Stack
6. Next Steps
```

### Getting Started

```txt
1. Prerequisites
2. Clone / use template
3. Install dependencies
4. Set up environment variables
5. Start web
6. Start docs
7. Start worker
8. Verify local development
```

MkSaaS Getting Started 采用 Prerequisites、Quick Installation、Install dependencies、Set up environment variables、Start development server、Next Steps 这种顺序；LaunchSaaS 的 quick-start 应参考这种流程，但补充 `apps/docs` 和 `apps/worker` 的启动。([MkSaaS][6])

### Configuration

```txt
1. websiteConfig
2. featuresConfig
3. navbarConfig
4. footerConfig
5. priceConfig
6. creditsConfig
7. docsConfig
```

### Core

```txt
1. Auth
2. Billing
3. Credits
4. API Keys
5. User Management
6. Email
7. Storage
```

### Worker

```txt
1. Trigger.dev Overview
2. Queues
3. Scheduled Tasks
4. Deployment
```

### Deployment

```txt
1. Vercel web deployment
2. Vercel docs deployment
3. Trigger.dev worker deployment
4. Stripe webhook configuration
5. Database setup
6. R2 storage setup
7. Environment checklist
```

### Codebase

```txt
1. Project Structure
2. Formatting & Linting
3. Updating from LaunchBase
```

---

# 8. 数据库需求

## 8.1 Auth

```txt
user
session
account
verification
```

## 8.2 Billing

```txt
billing_customer
billing_subscription
billing_payment
billing_invoice
billing_webhook_event
```

## 8.3 Credits

```txt
credit_account
credit_transaction
credit_grant
credit_expiration
```

## 8.4 API Keys

```txt
api_key
```

## 8.5 Newsletter

```txt
newsletter_subscription
```

## 8.6 Storage

```txt
file_asset
```

## 8.7 Admin

```txt
user_ban
audit_log
```

## 8.8 Notification

```txt
notification_preference
notification_event
```

---

# 9. 环境变量需求

`.env.example` 必须 SaaS 分区。

```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_DOCS_URL=http://localhost:3001
NEXT_PUBLIC_APP_NAME=LaunchSaaS

# Database
DATABASE_URL=

# Auth
BETTER_AUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# Redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Email
RESEND_API_KEY=
EMAIL_FROM=
SUPPORT_EMAIL=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY=
NEXT_PUBLIC_STRIPE_PRICE_PRO_YEARLY=
NEXT_PUBLIC_STRIPE_PRICE_LIFETIME=
NEXT_PUBLIC_STRIPE_PRICE_CREDITS_BASIC=
NEXT_PUBLIC_STRIPE_PRICE_CREDITS_STANDARD=
NEXT_PUBLIC_STRIPE_PRICE_CREDITS_PREMIUM=

# Storage - S3 / R2
STORAGE_REGION=
STORAGE_BUCKET_NAME=
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=
STORAGE_ENDPOINT=
STORAGE_PUBLIC_URL=

# Trigger.dev
TRIGGER_SECRET_KEY=
TRIGGER_PROJECT_ID=

# Analytics
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=

# Error Tracking
NEXT_PUBLIC_SENTRY_DSN=
SENTRY_ORG=
SENTRY_PROJECT=
SENTRY_AUTH_TOKEN=

# Captcha
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=

# Chatbox
NEXT_PUBLIC_CRISP_WEBSITE_ID=

# Notification
DISCORD_WEBHOOK_URL=
FEISHU_WEBHOOK_URL=
```

禁止加入：

```txt
OpenTelemetry variables
```

---

# 10. 开发脚本需求

根 `package.json`：

```json
{
  "scripts": {
    "dev": "turbo dev",
    "dev:web": "pnpm --filter web dev",
    "dev:docs": "pnpm --filter docs dev",
    "dev:worker": "pnpm --filter worker dev",
    "build": "turbo build",
    "build:web": "pnpm --filter web build",
    "build:docs": "pnpm --filter docs build",
    "typecheck": "turbo typecheck",
    "lint": "turbo lint",
    "format": "oxfmt .",
    "db:generate": "pnpm --filter @repo/db db:generate",
    "db:migrate": "pnpm --filter @repo/db db:migrate",
    "db:studio": "pnpm --filter @repo/db db:studio",
    "trigger:dev": "pnpm --filter worker trigger:dev",
    "trigger:deploy": "pnpm --filter worker trigger:deploy"
  }
}
```

`apps/docs/package.json`：

```json
{
  "name": "docs",
  "private": true,
  "scripts": {
    "dev": "next dev --port 3001",
    "build": "next build",
    "start": "next start --port 3001",
    "typecheck": "tsc --noEmit"
  }
}
```

`apps/worker/package.json`：

```json
{
  "name": "worker",
  "private": true,
  "scripts": {
    "dev": "trigger dev",
    "deploy": "trigger deploy",
    "trigger:dev": "trigger dev",
    "trigger:deploy": "trigger deploy"
  }
}
```

---

# 11. UI / 设计系统要求

## 11.1 web 设计

```txt
风格：OpenAI Developers + Vercel + Linear
要求：
1. 极简
2. 工程感
3. 可信
4. 大留白
5. 支持 light / dark
6. 不做传统 Admin
```

## 11.2 docs 设计

```txt
参考：MkSaaS docs 的文档站结构
要求：
1. 左侧 sidebar
2. 顶部搜索入口预留
3. 内容区清晰
4. 右侧 TOC
5. Copy Markdown 风格可以后续做，v0.1 先预留
6. 代码块清晰
7. callout 风格预留
8. dark mode 正常
```

## 11.3 技术约束

```txt
1. 不直接 import @radix-ui/*
2. 不新增原始 shadcn 组件作为业务依赖
3. 基础组件从 @repo/ui 输出
4. docs 组件可放 apps/docs/components/docs
5. 不引入 Biome
6. 不引入 OpenTelemetry
```

---

# 12. i18n 要求

v0.1 必须支持：

```txt
1. web 中文 / 英文
2. docs 中文 / 英文结构
3. Marketing 中英文
4. Auth 中英文
5. Dashboard 中英文
6. Pricing 中英文
7. Billing / Credits 术语统一
8. Docs 文件名中英文对应
```

docs 文件命名：

```txt
quick-start.mdx
quick-start.zh.mdx
```

meta 文件命名：

```txt
meta.json
meta.zh.json
```

---

# 13. v0.1 验收标准

## 13.1 Web

```txt
1. 首页可访问
2. Pricing 页面可访问
3. Blog 页面可访问
4. Changelog 页面可访问
5. Legal 页面可访问
6. 中英文切换正常
7. dark mode 正常
```

## 13.2 Docs

```txt
1. apps/docs 可本地启动
2. apps/docs 可 build
3. docs 首页可访问
4. docs sidebar 正常
5. docs nested routes 正常
6. introduction 页面完成
7. getting-started 页面完成
8. configuration 页面完成
9. auth 页面完成
10. billing 页面完成
11. credits 页面完成
12. trigger 页面完成
13. deployment 页面完成
14. project-structure 页面完成
15. .zh.mdx 文件结构存在
16. meta.json / meta.zh.json 生效
17. 代码块正常展示
18. docs 可部署到 Vercel
```

## 13.3 Auth

```txt
1. 用户注册成功
2. 用户登录成功
3. OAuth 登录成功
4. 忘记密码流程正常
5. 邮箱验证流程正常
6. 未登录访问 Dashboard 跳转登录
7. 封禁用户不可登录
```

## 13.4 Billing

```txt
1. 创建 Stripe Checkout 成功
2. 打开 Customer Portal 成功
3. Stripe webhook 签名校验成功
4. Stripe webhook 幂等成功
5. 订阅状态同步成功
6. 支付成功后积分发放成功
```

## 13.5 Credits

```txt
1. 注册赠送积分成功
2. 购买后发放积分成功
3. 用户可查看积分余额
4. 用户可查看积分交易记录
5. 积分消耗成功
6. 积分过期任务成功
7. 不允许余额变负
```

## 13.6 Trigger.dev

```txt
1. apps/worker 可本地运行
2. apps/worker 可部署
3. queues 已预定义
4. credits.expireCredits 可执行
5. credits.distributeSubscriptionCredits 可执行
6. billing.syncStripeSubscriptions 可执行
7. failed webhook retry 可执行
```

## 13.7 API Keys

```txt
1. 用户可创建 API Key
2. 完整 key 只展示一次
3. 列表只展示 mask
4. revoke 后立即失效
5. 服务端 verify 正常
```

## 13.8 工程质量

```txt
1. pnpm lint 通过
2. pnpm typecheck 通过
3. pnpm build 通过
4. pnpm build:docs 通过
5. pnpm trigger:dev 可运行
6. .env.example 完整
7. 无 Biome
8. 无 OpenTelemetry
9. 无 Mastra
10. 无 assistant-ui
11. 无 cron-job.org
```

---

# 14. v0.1 Codex 任务拆分

## TASK-001：建立产品文档和边界

```txt
目标：
固化 LaunchSaaS v0.1 PRD、工程边界和禁止项。

交付：
1. docs/product/LAUNCHSAAS_V0_1_PRD.md
2. docs/product/V0_1_ACCEPTANCE.md
3. docs/engineering/ARCHITECTURE.md
4. docs/engineering/CODEX_RULES.md
```

---

## TASK-002：新增 packages/config

```txt
目标：
建立配置中心。

交付：
1. website.ts
2. features.ts
3. navbar.tsx
4. footer.tsx
5. price.ts
6. credits.ts
7. docs.ts
8. routes.ts
9. index.ts
```

---

## TASK-003：整理 apps/web 路由骨架

```txt
目标：
整理 marketing / auth / dashboard / api 路由结构。

要求：
1. API 不放在 [locale] 下
2. Dashboard 需要登录保护
3. Admin 需要 admin 权限保护
```

---

## TASK-004：建立 apps/docs 文档站点

```txt
目标：
开发可运行的 docs 站点，不只是写 Markdown。

交付：
1. apps/docs package
2. docs app route
3. docs layout
4. docs sidebar
5. docs content source
6. source.config.ts
7. meta.json / meta.zh.json
8. introduction.mdx / introduction.zh.mdx
9. getting-started 文档
10. configuration 文档
11. core 文档
12. worker 文档
13. deployment 文档
14. codebase 文档
```

---

## TASK-005：Marketing 基础页面

```txt
目标：
实现首页、Pricing、Blog、Changelog、Legal 基础页面。

要求：
1. 从 packages/config 读取配置
2. 支持中英文
3. 支持 light / dark
```

---

## TASK-006：Auth 增强

```txt
目标：
补齐 SaaS 级认证流程。

范围：
1. sign-in
2. sign-up
3. forgot-password
4. verify-email
5. OAuth
6. banned user guard
```

---

## TASK-007：数据库 Schema

```txt
目标：
新增 SaaS 所需 schema。

范围：
1. billing
2. credits
3. api_key
4. newsletter
5. file_asset
6. user_ban
7. audit_log
8. notification
```

---

## TASK-008：Billing / Stripe

```txt
目标：
实现 Stripe Checkout / Portal / Webhook。

要求：
1. webhook 幂等
2. 状态以 webhook 为准
3. 支付成功后触发 credits grant
```

---

## TASK-009：Credits

```txt
目标：
实现积分账本。

要求：
1. grant
2. consume
3. refund
4. expire
5. balance
6. idempotencyKey
```

---

## TASK-010：Trigger.dev Worker

```txt
目标：
建立 apps/worker 并接入 Trigger.dev。

范围：
1. queues
2. credits tasks
3. billing tasks
4. email tasks
5. newsletter tasks
6. storage cleanup
```

---

## TASK-011：User Management

```txt
目标：
实现管理员用户管理。

范围：
1. users list
2. user detail
3. ban / unban
4. role update
5. audit log
```

---

## TASK-012：API Keys

```txt
目标：
实现 API Key 管理。

范围：
1. create
2. list
3. revoke
4. verify
5. one-time reveal
6. hash storage
```

---

## TASK-013：Email / Newsletter

```txt
目标：
实现邮件模板和 newsletter。

范围：
1. welcome
2. verify-email
3. forgot-password
4. payment-success
5. credits-granted
6. subscribe
7. unsubscribe
```

---

## TASK-014：Storage / R2

```txt
目标：
实现 S3-compatible storage。

范围：
1. signed upload URL
2. avatar upload
3. public URL
4. file_asset
5. orphan cleanup
```

---

## TASK-015：部署与验收文档

```txt
目标：
完成部署和 smoke test。

交付：
1. docs/deployment/vercel
2. docs/deployment/trigger-dev
3. docs/deployment/stripe-webhook
4. docs/deployment/environment-checklist
5. docs/testing/SMOKE_TEST.md
6. docs/testing/RELEASE_CHECKLIST.md
```

---

# 15. v0.1 实施顺序

```txt
1. TASK-001：产品文档和边界
2. TASK-002：packages/config
3. TASK-003：apps/web 路由骨架
4. TASK-004：apps/docs 文档站点
5. TASK-007：数据库 schema
6. TASK-006：Auth 增强
7. TASK-008：Billing / Stripe
8. TASK-009：Credits
9. TASK-010：Trigger.dev Worker
10. TASK-011：User Management
11. TASK-012：API Keys
12. TASK-013：Email / Newsletter
13. TASK-014：Storage / R2
14. TASK-005：Marketing 基础页面
15. TASK-015：部署与验收文档
```

这里故意把 `apps/docs` 放到前面。原因是：

```txt
LaunchSaaS 是模板产品。
模板产品没有 docs，就不是完整产品。
```

---

# 16. 最终结论

LaunchSaaS v0.1 的标准定义应该是：

```txt
SaaS Core + Docs Site Foundation
```

不是：

```txt
SaaS Core + 几个 Markdown 文档
```

v0.1 完成后，LaunchSaaS 必须同时具备：

```txt
1. 可运行的 web
2. 可运行的 docs
3. 可运行的 worker
4. 可配置的 SaaS 能力
5. 可支付的 billing
6. 可追溯的 credits
7. 可部署的生产路径
8. 可阅读的开发者文档站点
```

[1]: https://mksaas.com/docs "Introduction | MkSaaS - Make Your AI SaaS Product in a Weekend"
[2]: https://mksaas.com/docs/config/website "Website Configuration | MkSaaS - Make Your AI SaaS Product in a Weekend"
[3]: https://mksaas.com/docs/docs "Docs | MkSaaS - Make Your AI SaaS Product in a Weekend"
[4]: https://trigger.dev/docs/tasks/scheduled?utm_source=chatgpt.com "Scheduled tasks (cron)"
[5]: https://trigger.dev/launchweek/0/trigger-v4-ga?utm_source=chatgpt.com "Trigger.dev v4 GA"
[6]: https://mksaas.com/docs/start "Getting Started | MkSaaS - Make Your AI SaaS Product in a Weekend"
