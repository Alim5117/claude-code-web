import { test } from "@playwright/test";

const sizes = [{ n: "desktop", w: 1440, h: 900 }, { n: "mobile", w: 390, h: 844 }];
for (const s of sizes) {
  test(`screenshots ${s.n}`, async ({ page }) => {
    await page.setViewportSize({ width: s.w, height: s.h });
    await page.goto("/");
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo({ top: 0, behavior: "instant" }); });
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `test-results/shots/${s.n}-full.png`, fullPage: true });
    for (const id of ["top", "about", "products", "philosophy", "production", "instagram", "youtube", "contact"]) {
      await page.locator(`#${id}`).screenshot({ path: `test-results/shots/${s.n}-${id}.png` });
    }
  });
}
