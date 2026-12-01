import { expect, test } from "@playwright/test";

/** GTM must not load before consent, and must load after Accept (when NEXT_PUBLIC_GTM_ID is set). */

test("no GTM request before consent; banner has equal-prominence choices", async ({ page }) => {
  const gtm: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("googletagmanager.com")) gtm.push(r.url());
  });
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: "Cookies" });
  await expect(dialog).toBeVisible();
  for (const name of ["Accept", "Reject", "Settings"]) await expect(dialog.getByRole("button", { name, exact: true })).toBeVisible();
  await page.waitForTimeout(1000);
  expect(gtm).toHaveLength(0);

  await dialog.getByRole("button", { name: "Reject", exact: true }).click();
  await page.reload();
  await page.waitForTimeout(1000);
  expect(gtm).toHaveLength(0);
});

test("GTM loads only after Accept", async ({ page }) => {
  test.skip(!process.env.NEXT_PUBLIC_GTM_ID, "NEXT_PUBLIC_GTM_ID not set for this build");
  await page.route("**/googletagmanager.com/**", (r) => r.fulfill({ status: 200, body: "" }));
  await page.goto("/");
  const req = page.waitForRequest((r) => r.url().includes("googletagmanager.com/gtm.js"));
  await page.getByRole("button", { name: "Accept", exact: true }).click();
  await req;
});

test("cookie settings can be reopened from the footer", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Reject", exact: true }).click();
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await expect(page.getByRole("dialog", { name: "Cookies" })).toBeVisible();
  await expect(page.getByRole("checkbox", { name: /Analytics/ })).not.toBeChecked();
});

test("every page carries the introducer disclosure", async ({ page }) => {
  for (const path of ["/", "/about", "/how-it-works", "/finance/bridging", "/learn", "/faqs", "/enquire", "/contact", "/partner", "/legal/privacy"]) {
    await page.goto(path);
    await expect(page.locator("[data-disclosure]").first()).toContainText("independent introducer");
  }
});
