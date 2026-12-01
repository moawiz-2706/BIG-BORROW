import { test } from "@playwright/test";

/** QA screenshots at the review breakpoints. Run: pnpm test:e2e screenshots --project=desktop */
const widths = [360, 390, 768, 1280, 1440];
const pages = ["/", "/finance/bridging", "/enquire", "/how-it-works", "/learn/exit-routes", "/already-stuck"];

test.describe.configure({ mode: "serial" });

for (const path of pages) {
  test(`screenshots ${path}`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "one pass is enough");
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.cookie = `tbb_consent=${encodeURIComponent(JSON.stringify({ v: 1, analytics: false, marketing: false, ts: "" }))}; path=/`);
      await page.reload();
      await page.emulateMedia({ reducedMotion: "reduce" });
      const name = path === "/" ? "home" : path.slice(1).replace(/\//g, "_");
      await page.screenshot({ path: `qa/screenshots/${name}-${w}.png`, fullPage: true });
    }
  });
}
