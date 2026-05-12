import { websiteConfig } from "@repo/config";

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale = "en" satisfies Locale;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getLocalizedPath(locale: Locale, path: string) {
  if (locale === defaultLocale) {
    return path;
  }

  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export const dictionaries = {
  en: {
    metadata: {
      description: websiteConfig.description.en,
    },
    home: {
      nav: ["Docs", "Templates", "Packages", "GitHub"],
      title: "LaunchSaaS",
      description:
        "Production-grade SaaS starter built on LaunchBase, with a clear path toward auth, billing, credits, workers, docs, and deployment.",
      primaryCta: "Get Started",
      secondaryCta: "View on GitHub",
      github: "GitHub",
      deploy: "Deploy",
      docs: "Docs",
      preview: {
        treeTitle: "Monorepo",
        terminalTitle: "Terminal",
        deployTitle: "Deploy",
        deployStatus: "Production checks passed",
        command: "pnpm build",
        output: "web, docs, packages ready",
      },
      featuresTitle: "SaaS foundations without changing the stack.",
      featuresDescription:
        "The starter keeps infrastructure decisions explicit so a team or coding agent can move without guessing.",
      features: [
        ["Monorepo Ready", "Turborepo, pnpm workspaces, shared tooling, and clear package boundaries."],
        ["Type-safe API", "oRPC and TanStack Query wiring for predictable full-stack contracts."],
        ["AI Coding Rules", "Root and package-local AGENTS.md files define safe editing behavior."],
        ["Vercel First", "App structure, env guidance, and build commands match Vercel deployment."],
        ["Database Ready", "PostgreSQL, Drizzle ORM, Redis, auth, and env validation are in place."],
        [
          "Production Workflow",
          "CI, dependency automation, telemetry, analytics, and security packages are included.",
        ],
      ],
      architectureTitle: "A SaaS starter with visible boundaries.",
      architectureDescription:
        "LaunchSaaS favors small packages and explicit ownership over hidden framework magic.",
      architecture: [
        ["apps/web", "Primary product surface, routes, auth mounts, and RPC entrypoints."],
        ["apps/api", "API boundary prepared for services that need an independent runtime."],
        ["packages/ui", "Shared primitives, fonts, styles, and low-level utilities."],
        ["packages/db", "Drizzle schema, database client, and migration configuration."],
        ["packages/config", "Shared configuration boundary for product-specific defaults."],
        ["AGENTS.md", "Coding rules, ownership constraints, and safety checks for AI agents."],
        ["DESIGN.md", "Visual system rules that keep implementation consistent over time."],
      ],
      workflowTitle: "Built for AI-assisted engineering.",
      workflowDescription:
        "LaunchSaaS gives coding agents the context they need: task contracts, package boundaries, review habits, and validation commands.",
      workflow: [
        ["Read", "Agents start from AGENTS.md, DESIGN.md, package rules, and existing code."],
        ["Edit", "Changes stay small, typed, scoped to package ownership, and aligned with local patterns."],
        ["Review", "Lint, typecheck, build, and visual QA make handoff evidence explicit."],
      ],
      footer: "Production-grade TypeScript starter. MIT licensed with upstream attribution preserved.",
    },
    login: {
      title: "Sign in",
      description: "Continue with Google to access protected LaunchSaaS routes.",
      continueWithGoogle: "Continue with Google",
      redirecting: "Redirecting...",
      startError: "Unable to start Google sign in.",
    },
    marketingPages: {
      label: "Route skeleton",
      home: "Home",
      planned: "Planned in v0.1",
      slugLabel: "Slug",
      pages: {
        pricing: {
          title: "Pricing",
          description:
            "Pricing is available as a stable route. Stripe checkout, portal access, and subscription sync arrive in the billing TASK.",
          details: ["Plan copy is placeholder-only.", "No checkout session is created from this page."],
        },
        blog: {
          title: "Blog",
          description:
            "The blog index route is reserved for the v0.1 content system. Posts are not published from this placeholder.",
          details: ["Content source wiring is future scope.", "Newsletter capture is not implemented here."],
        },
        blogPost: {
          title: "Blog article",
          description:
            "This blog detail route confirms the URL shape without adding the future content pipeline.",
          details: ["The requested slug is displayed for routing verification.", "No MDX or CMS loading runs here."],
        },
        changelog: {
          title: "Changelog",
          description:
            "The changelog route is reserved for product updates and release notes in a later content TASK.",
          details: ["No changelog entries are stored yet.", "This page only verifies navigation and locale routing."],
        },
        about: {
          title: "About",
          description:
            "About page routing is in place for LaunchSaaS product context without adding new marketing content.",
          details: ["Product context content is future scope.", "No brand asset changes."],
        },
        contact: {
          title: "Contact",
          description:
            "The contact route is reserved for future support and sales entrypoints. No form submission is active.",
          details: ["No email provider is called.", "No newsletter or CRM integration is added."],
        },
        waitlist: {
          title: "Waitlist",
          description:
            "The waitlist route is reserved for a future newsletter or launch capture flow.",
          details: ["No address is collected.", "No third-party service is configured."],
        },
        privacy: {
          title: "Privacy",
          description:
            "Privacy policy routing is available as a legal placeholder until formal policy content is added.",
          details: ["This is not legal advice.", "No new tracking behavior is introduced."],
        },
        terms: {
          title: "Terms",
          description:
            "Terms routing is available as a legal placeholder until formal terms content is added.",
          details: ["This is not a final legal agreement.", "No billing or account contract is implemented here."],
        },
      },
    },
    authPages: {
      label: "Auth skeleton",
      backToLogin: "Back to sign in",
      pages: {
        signUp: {
          title: "Create account",
          description:
            "Registration is planned for the auth enhancement TASK. This route is stable but does not create users yet.",
          action: "Email/password and OAuth registration are not enabled here.",
        },
        forgotPassword: {
          title: "Forgot password",
          description:
            "Password recovery is planned for the auth enhancement TASK. This placeholder does not send reset email.",
          action: "No email provider is called from this page.",
        },
        verifyEmail: {
          title: "Verify email",
          description:
            "Email verification is planned for the auth enhancement TASK. This route only reserves the URL.",
          action: "Verification tokens are not consumed here.",
        },
      },
    },
    admin: {
      title: "Dashboard",
      welcome: "Welcome",
    },
    dashboardPages: {
      productLabel: "LaunchSaaS app",
      signOutLabel: "Protected route skeleton",
      adminOnly: "Admin-only placeholder",
      pages: {
        overview: {
          title: "Dashboard",
          description:
            "Dashboard routing is protected and ready for v0.1 SaaS modules. Live billing, credits, and API key data are future TASK scope.",
          cards: ["Current plan placeholder", "Subscription status placeholder", "Credits balance placeholder"],
        },
        settings: {
          title: "Settings",
          description:
            "Settings routing is protected. Profile, notification, and storage settings are planned for later TASKs.",
          cards: ["Account profile placeholder", "Notification preferences placeholder", "Avatar upload placeholder"],
        },
        billing: {
          title: "Billing",
          description:
            "Billing routing is protected. Stripe checkout, customer portal, and webhook sync are not implemented in TASK-003.",
          cards: ["Plan status placeholder", "Checkout entrypoint placeholder", "Customer portal placeholder"],
        },
        credits: {
          title: "Credits",
          description:
            "Credits routing is protected. Ledger balance, transactions, grants, consumption, and expiration arrive in the credits TASK.",
          cards: ["Balance placeholder", "Ledger placeholder", "Package purchase placeholder"],
        },
        apiKeys: {
          title: "API Keys",
          description:
            "API key routing is protected. Key creation, hashing, one-time reveal, revoke, and verification are future TASK scope.",
          cards: ["Key list placeholder", "Create key placeholder", "Revoke key placeholder"],
        },
        adminUsers: {
          title: "Admin users",
          description:
            "Admin user routing is protected by an admin role check. User search, pagination, status changes, and audit logs are future TASK scope.",
          cards: ["User list placeholder", "Role management placeholder", "Audit log placeholder"],
        },
      },
    },
  },
  zh: {
    metadata: {
      description: websiteConfig.description.zh,
    },
    home: {
      nav: ["文档", "模板", "包", "GitHub"],
      title: "LaunchSaaS",
      description:
        "基于 LaunchBase 的生产级 SaaS starter，为 auth、billing、credits、worker、docs 和部署能力保留清晰演进路径。",
      primaryCta: "开始使用",
      secondaryCta: "查看 GitHub",
      github: "GitHub",
      deploy: "部署",
      docs: "文档",
      preview: {
        treeTitle: "Monorepo",
        terminalTitle: "Terminal",
        deployTitle: "Deploy",
        deployStatus: "生产检查已通过",
        command: "pnpm build",
        output: "web、docs、packages 已就绪",
      },
      featuresTitle: "不改变技术栈的 SaaS 基础。",
      featuresDescription: "LaunchSaaS 把基础设施决策显式化，让团队和 coding agent 都不需要猜测。",
      features: [
        ["Monorepo Ready", "Turborepo、pnpm workspaces、共享工具和清晰的包边界。"],
        ["Type-safe API", "oRPC 与 TanStack Query 串联出可预测的全栈契约。"],
        ["AI Coding Rules", "根目录与包级 AGENTS.md 定义安全编辑行为。"],
        ["Vercel First", "应用结构、环境变量说明和构建命令匹配 Vercel 部署。"],
        ["Database Ready", "PostgreSQL、Drizzle ORM、Redis、auth 和环境校验已就绪。"],
        ["Production Workflow", "包含 CI、依赖自动化、telemetry、analytics 和 security 包。"],
      ],
      architectureTitle: "边界清晰的 starter。",
      architectureDescription: "LaunchSaaS 优先使用小包和明确所有权，而不是隐藏在框架魔法里。",
      architecture: [
        ["apps/web", "主产品界面、路由、auth 挂载和 RPC 入口。"],
        ["apps/api", "为需要独立运行时的服务预留 API 边界。"],
        ["packages/ui", "共享 UI 原语、字体、样式和底层工具。"],
        ["packages/db", "Drizzle schema、数据库客户端和迁移配置。"],
        ["packages/config", "产品默认配置的共享边界。"],
        ["AGENTS.md", "AI agent 的编码规则、所有权约束和安全检查。"],
        ["DESIGN.md", "让后续实现保持一致的视觉系统规则。"],
      ],
      workflowTitle: "为 AI 辅助工程而建。",
      workflowDescription:
        "LaunchSaaS 为 coding agent 提供必要上下文：任务契约、包边界、审查习惯和验证命令。",
      workflow: [
        ["Read", "Agent 从 AGENTS.md、DESIGN.md、包规则和现有代码开始。"],
        ["Edit", "改动保持小、类型安全、范围清晰，并符合本地模式。"],
        ["Review", "通过 lint、typecheck、build 和视觉 QA 交付明确证据。"],
      ],
      footer: "生产级 TypeScript starter。MIT 许可，并保留上游署名。",
    },
    login: {
      title: "登录",
      description: "使用 Google 继续访问 LaunchSaaS 受保护路由。",
      continueWithGoogle: "使用 Google 继续",
      redirecting: "正在跳转...",
      startError: "无法启动 Google 登录。",
    },
    marketingPages: {
      label: "路由骨架",
      home: "首页",
      planned: "v0.1 计划中",
      slugLabel: "Slug",
      pages: {
        pricing: {
          title: "Pricing",
          description:
            "Pricing 已作为稳定路由存在。Stripe checkout、客户门户和订阅同步会在 billing TASK 实现。",
          details: ["套餐文案仅为占位。", "此页面不会创建 checkout session。"],
        },
        blog: {
          title: "Blog",
          description: "Blog 索引路由为 v0.1 内容系统预留。当前占位页不会发布文章。",
          details: ["内容源接入属于后续范围。", "这里不实现 newsletter 订阅。"],
        },
        blogPost: {
          title: "Blog 文章",
          description: "Blog 详情路由用于确认 URL 形状，不接入后续内容管线。",
          details: ["页面会展示请求的 slug 以便验证路由。", "这里不会加载 MDX 或 CMS。"],
        },
        changelog: {
          title: "Changelog",
          description: "Changelog 路由为后续产品更新和 release notes 预留。",
          details: ["当前没有 changelog 条目。", "此页面只验证导航和 locale 路由。"],
        },
        about: {
          title: "About",
          description: "About 路由已就位，用于后续 LaunchSaaS 产品背景内容。",
          details: ["产品背景内容属于后续范围。", "不修改品牌资产。"],
        },
        contact: {
          title: "Contact",
          description: "Contact 路由为后续支持和销售入口预留。当前没有表单提交。",
          details: ["不会调用邮件服务。", "不接入 newsletter 或 CRM。"],
        },
        waitlist: {
          title: "Waitlist",
          description: "Waitlist 路由为后续 newsletter 或发布等待名单流程预留。",
          details: ["当前不收集邮箱。", "不配置第三方服务。"],
        },
        privacy: {
          title: "Privacy",
          description: "Privacy 路由作为 legal 占位存在，正式政策内容后续补充。",
          details: ["这不是法律建议。", "不引入新的 tracking 行为。"],
        },
        terms: {
          title: "Terms",
          description: "Terms 路由作为 legal 占位存在，正式条款内容后续补充。",
          details: ["这不是最终法律协议。", "这里不实现 billing 或账号合同。"],
        },
      },
    },
    authPages: {
      label: "认证骨架",
      backToLogin: "返回登录",
      pages: {
        signUp: {
          title: "创建账号",
          description: "注册能力会在 auth enhancement TASK 实现。当前路由稳定，但不会创建用户。",
          action: "这里未启用邮箱密码或 OAuth 注册。",
        },
        forgotPassword: {
          title: "忘记密码",
          description: "密码找回会在 auth enhancement TASK 实现。当前占位页不会发送重置邮件。",
          action: "此页面不会调用邮件服务。",
        },
        verifyEmail: {
          title: "验证邮箱",
          description: "邮箱验证会在 auth enhancement TASK 实现。当前只预留 URL。",
          action: "这里不会消费验证 token。",
        },
      },
    },
    admin: {
      title: "控制台",
      welcome: "欢迎",
    },
    dashboardPages: {
      productLabel: "LaunchSaaS 应用",
      signOutLabel: "受保护路由骨架",
      adminOnly: "仅管理员占位页",
      pages: {
        overview: {
          title: "Dashboard",
          description:
            "Dashboard 路由已受保护，并为 v0.1 SaaS 模块预留。真实 billing、credits 和 API key 数据属于后续 TASK。",
          cards: ["当前套餐占位", "订阅状态占位", "积分余额占位"],
        },
        settings: {
          title: "Settings",
          description: "Settings 路由已受保护。个人资料、通知和存储设置会在后续 TASK 实现。",
          cards: ["账号资料占位", "通知偏好占位", "头像上传占位"],
        },
        billing: {
          title: "Billing",
          description:
            "Billing 路由已受保护。Stripe checkout、客户门户和 webhook 同步不会在 TASK-003 实现。",
          cards: ["套餐状态占位", "Checkout 入口占位", "客户门户占位"],
        },
        credits: {
          title: "Credits",
          description:
            "Credits 路由已受保护。账本余额、交易、发放、消耗和过期会在 credits TASK 实现。",
          cards: ["余额占位", "账本占位", "积分包购买占位"],
        },
        apiKeys: {
          title: "API Keys",
          description:
            "API key 路由已受保护。创建、哈希存储、一次性展示、revoke 和 verify 属于后续 TASK。",
          cards: ["Key 列表占位", "创建 Key 占位", "Revoke Key 占位"],
        },
        adminUsers: {
          title: "Admin users",
          description:
            "Admin users 路由通过 admin role 检查保护。用户搜索、分页、状态变更和 audit log 属于后续 TASK。",
          cards: ["用户列表占位", "角色管理占位", "Audit log 占位"],
        },
      },
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
