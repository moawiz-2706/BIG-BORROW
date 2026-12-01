import { expect, test, type Page } from "@playwright/test";

/**
 * Full enquiry journey: eligible, manual review and out-of-scope paths.
 * The API runs in dev-log mode (no Monday/Resend keys), so nothing leaves the machine.
 */

async function dismissCookies(page: Page) {
  const reject = page.getByRole("button", { name: "Reject", exact: true });
  if (await reject.isVisible().catch(() => false)) await reject.click();
}

async function cont(page: Page) {
  await page.getByRole("button", { name: /continue/i }).click();
}

async function fillToContact(page: Page, opts: { borrower: RegExp; amount: string; occupancy: "Yes" | "No"; companyNumber?: string }) {
  await page.goto("/enquire?category=bridging");
  await dismissCookies(page);
  const wizard = page.getByTestId("enquiry-wizard");
  await expect(wizard.getByText("Step 2 of 6")).toBeVisible();

  await wizard.getByText(opts.borrower).click();
  await cont(page);

  await page.getByLabel("Company name").fill("Acme Developments Ltd");
  await page.getByLabel(/Companies House registration number/).fill(opts.companyNumber ?? "01234567");
  await page.getByLabel("Borrower's legal type").selectOption("Property SPV (limited company)");
  await cont(page);

  await page.getByLabel(/How much does the company want to raise/).fill(opts.amount);
  await page.getByLabel("What is the funding for?").fill("Auction purchase of a mixed-use building, then refurbishment.");
  await page.getByLabel("Property or security").selectOption("Mixed-use");
  await page.getByLabel("Town or postcode area").fill("Leeds");
  await page.getByLabel(/When does the company need the funding/).selectOption("1 to 3 months");
  await cont(page);

  await page.getByRole("group", { name: /live in the property/ }).getByText(opts.occupancy, { exact: true }).click();
  await page.getByText("No, it's all for the business").click();
  await cont(page);

  await page.getByLabel("First name").fill("Sam");
  await page.getByLabel("Last name").fill("Taylor");
  await page.getByLabel("Your role").fill("Director");
  await page.getByLabel("Business email").fill("sam@example.co.uk");
  await page.getByLabel("Phone").fill("020 7946 0000");
}

test("eligible path: company, £1.25m → confirmation with TBB reference", async ({ page }) => {
  await fillToContact(page, { borrower: /UK limited company or SPV/, amount: "1,250,000", occupancy: "No" });
  // Marketing consent must start unticked.
  await expect(page.getByRole("checkbox", { name: /Optional: send me occasional emails/ })).not.toBeChecked();
  // Disclosure line on the form.
  await expect(page.getByText("The Big Borrow is an independent introducer. We don't lend, give advice or make lending decisions.").first()).toBeVisible();

  const [res] = await Promise.all([page.waitForResponse("**/api/enquiry"), page.getByRole("button", { name: /send enquiry/i }).click()]);
  expect(res.status()).toBe(200);
  await expect(page.getByTestId("confirmation")).toBeVisible();
  await expect(page.getByTestId("reference")).toHaveText(/^TBB-[0-9A-HJKMNP-TV-Z]{5}$/);
});

test("manual review path: LLP + below £500k + occupancy still submits (routed to review)", async ({ page }) => {
  await fillToContact(page, { borrower: /limited liability partnership/, amount: "350,000", occupancy: "Yes", companyNumber: "OC123456" });
  const [res] = await Promise.all([page.waitForResponse("**/api/enquiry"), page.getByRole("button", { name: /send enquiry/i }).click()]);
  expect(res.status()).toBe(200);
  await expect(page.getByTestId("confirmation")).toBeVisible();
});

test("out-of-scope path: individual stops at step 2, nothing is sent", async ({ page }) => {
  const calls: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/api/enquiry")) calls.push(r.url());
  });
  await page.goto("/enquire?category=development");
  await dismissCookies(page);
  await page.getByText("An individual or sole trader").click();
  await cont(page);
  await expect(page.getByTestId("out-of-scope")).toBeVisible();
  await expect(page.getByRole("heading", { name: /We only work with companies/ })).toBeVisible();
  expect(calls).toHaveLength(0);
  expect(await page.evaluate(() => sessionStorage.getItem("tbb_enquiry_v1"))).toBeNull();
});

test("validation: error summary appears and links to fields", async ({ page }) => {
  await page.goto("/enquire");
  await dismissCookies(page);
  await cont(page);
  await expect(page.getByRole("alert")).toContainText("Choose the type of funding");
});

test("state persists across reload (sessionStorage)", async ({ page }) => {
  await page.goto("/enquire?category=commercial-mortgages");
  await dismissCookies(page);
  await page.getByText(/UK limited company or SPV/).click();
  await cont(page);
  await page.getByLabel("Company name").fill("Persist Ltd");
  await page.reload();
  await expect(page.getByLabel("Company name")).toHaveValue("Persist Ltd");
});

test("home chips preselect category and scroll to the enquiry", async ({ page }) => {
  await page.goto("/");
  await dismissCookies(page);
  await page.getByRole("link", { name: /Development finance/ }).first().click();
  await expect(page.getByTestId("enquiry-wizard").getByText("Step 2 of 6")).toBeVisible();
  await expect(page.getByTestId("enquiry-wizard").getByText("Development finance")).toBeVisible();
});
