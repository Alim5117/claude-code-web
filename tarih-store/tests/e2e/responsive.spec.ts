import { test, expect } from "@playwright/test";

const sizes = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small-mobile", width: 320, height: 640 },
];

for (const s of sizes) {
  test(`PW-08 ${s.name} ${s.width}x${s.height}: no horizontal overflow, undistorted images`, async ({ page }) => {
    await page.setViewportSize({ width: s.width, height: s.height });
    await page.goto("/");
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 30)); } });
    await page.waitForLoadState("networkidle");
    const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    expect(o.sw).toBeLessThanOrEqual(o.cw);
    // elements sticking out of the viewport
    const wide = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("main *, footer *")]
      .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > innerWidth + 1; })
      .map((e) => e.className || e.tagName).slice(0, 5));
    expect(wide).toEqual([]);
    // rendered aspect ratio of product photos stays 4:5 (source ratio 1817:2272)
    const ratios = await page.$$eval("img", (is) => is.filter((i) => i.getBoundingClientRect().width > 0 && !i.closest(".pgallery")).map((i) => { const r = i.getBoundingClientRect(); return r.width / r.height; }));
    for (const r of ratios) expect(Math.abs(r - 1817 / 2272)).toBeLessThan(0.02);
  });
}
