import { expect, test } from "@playwright/test";

test.describe("web smoke", () => {
  test("renders the landing page", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/LaunchSaaS/);
    await expect(page.getByRole("heading", { name: "LaunchSaaS" })).toBeVisible();
    await expect(page.getByText("Production-grade SaaS starter built on LaunchBase")).toBeVisible();
    await expect(page.getByRole("link", { name: "Get Started" })).toBeVisible();
  });

  test("renders the localized landing page", async ({ page }) => {
    await page.goto("/zh");

    await expect(page.getByRole("heading", { name: "LaunchSaaS" })).toBeVisible();
    await expect(page.getByText("基于 LaunchBase 的生产级 SaaS starter")).toBeVisible();
    await expect(page.getByRole("link", { name: "开始使用" })).toBeVisible();
  });

  test("renders the login page", async ({ page }) => {
    await page.goto("/auth/login");

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Continue with Google" })).toBeVisible();
  });

  test("renders the localized login page", async ({ page }) => {
    await page.goto("/zh/auth/login");

    await expect(page).toHaveURL(/\/zh\/auth\/login$/);
    await expect(page.getByRole("heading", { name: "登录" })).toBeVisible();
    await expect(page.getByRole("button", { name: "使用 Google 继续" })).toBeVisible();
  });

  test("renders public route skeleton placeholders", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByRole("heading", { name: "Pricing" })).toBeVisible();
    await expect(page.getByText("Stripe checkout, portal access, and subscription sync")).toBeVisible();

    await page.goto("/blog/example-launch-note");
    await expect(page.getByRole("heading", { name: "Blog article" })).toBeVisible();
    await expect(page.getByText("example-launch-note")).toBeVisible();

    await page.goto("/legal/privacy");
    await expect(page.getByRole("heading", { name: "Privacy" })).toBeVisible();
  });

  test("renders localized public route skeleton placeholders", async ({ page }) => {
    await page.goto("/zh/pricing");
    await expect(page.getByRole("heading", { name: "Pricing" })).toBeVisible();
    await expect(page.getByText("Stripe checkout、客户门户和订阅同步")).toBeVisible();

    await page.goto("/zh/changelog");
    await expect(page.getByRole("heading", { name: "Changelog" })).toBeVisible();
    await expect(page.getByText("Changelog 路由为后续产品更新")).toBeVisible();
  });

  test("redirects anonymous dashboard access to login", async ({ page }) => {
    await page.goto("/dashboard");

    await expect(page).toHaveURL(/\/auth\/login\?next=%2Fdashboard$/);
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  });

  test("keeps planned API route handlers outside localized routes", async ({ request }) => {
    const stripeWebhook = await request.get("/api/webhooks/stripe");
    expect(stripeWebhook.status()).toBe(501);
    expect(stripeWebhook.headers().allow).toBe("GET, POST");
    expect(await stripeWebhook.json()).toEqual(
      expect.objectContaining({ status: "planned", surface: "Stripe webhook" })
    );

    const localizedWebhook = await request.get("/zh/api/webhooks/stripe");
    expect(localizedWebhook.status()).toBe(404);
  });
});
