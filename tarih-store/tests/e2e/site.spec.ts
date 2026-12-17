import { test, expect } from "@playwright/test";

test("PW-01/10 loads without console, page or network errors", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") problems.push(`console: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`requestfailed: ${r.url()}`));
  page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`); });
  await page.goto("/");
  await expect(page).toHaveTitle(/TARIH STORE/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 40)); } });
  await page.waitForLoadState("networkidle");
  expect(problems).toEqual([]);
});

test("PW-02 images load with non-zero natural size", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 40)); } });
  await page.waitForLoadState("networkidle");
  const imgs = await page.$$eval("img", (els) => els.map((e) => ({ src: e.currentSrc, w: e.naturalWidth, h: e.naturalHeight })));
  expect(imgs.length).toBeGreaterThanOrEqual(4);
  for (const i of imgs) { expect(i.w, i.src).toBeGreaterThan(0); expect(i.h, i.src).toBeGreaterThan(0); }
  for (const f of ["G_Fon.webp", "G_Front-1100.webp", "G_Back-1100.webp"]) {
    expect((await page.request.get(`/images/${f}`)).ok(), f).toBe(true);
  }
});

test("PW-03 anchor navigation reaches each section", async ({ page, isMobile }) => {
  await page.goto("/");
  for (const [name, id] of [["Коллекция", "products"], ["О бренде", "about"], ["Контакты", "contact"]] as const) {
    if (isMobile) await page.getByRole("button", { name: /меню/i }).click();
    await page.getByRole("navigation", { name: "Основная навигация" }).getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect.poll(async () => page.locator(`#${id}`).evaluate((el) => Math.abs(el.getBoundingClientRect().top)), { timeout: 5000 }).toBeLessThan(120);
  }
});

test("PW-04 hoodie card: two photos, switcher, order link", async ({ page }) => {
  await page.goto("/#products");
  const card = page.locator("article.card--hoodie");
  await expect(card.locator("img")).toHaveCount(2);
  const order = card.getByRole("link", { name: "Заказать" });
  const href = (await order.getAttribute("href"))!;
  expect(href.startsWith("mailto:musin.rasull@mail.ru?")).toBe(true);
  expect(new URLSearchParams(href.split("?")[1]).get("subject")).toBe("Заказ худи — TARIH STORE");
  await expect(card.getByText(/4\s?590\s?₽/)).toBeVisible();
  await expect(card.getByText("S, M, L")).toBeVisible();
  const tee = page.locator("article.card--tshirt");
  await expect(tee.getByText(/2\s?490\s?₽/)).toBeVisible();
  await expect(tee.locator("img")).toHaveCount(0);
  await expect(tee.getByRole("link", { name: /instagram/i })).toHaveAttribute("href", "https://www.instagram.com/tarih.store/");
});

test("PW-04b mobile switcher shows one view at a time", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/#products");
  const frames = page.locator(".card--hoodie .gallery__frame");
  await expect(frames.filter({ visible: true })).toHaveCount(1);
  await page.getByRole("button", { name: "Сзади", exact: true }).click();
  await expect(frames.nth(1)).toBeVisible();
  await expect(frames.nth(0)).toBeHidden();
});

test("PW-05/06/07 external links and email", async ({ page }) => {
  await page.goto("/");
  for (const name of [/подписаться в instagram/i, /наш instagram/i]) {
    const a = page.getByRole("link", { name }).first();
    await expect(a).toHaveAttribute("href", "https://www.instagram.com/tarih.store/");
    await expect(a).toHaveAttribute("target", "_blank");
    await expect(a).toHaveAttribute("rel", "noopener noreferrer");
  }
  const yt = page.getByRole("link", { name: /перейти на youtube/i });
  await expect(yt).toHaveAttribute("href", "https://www.youtube.com/@barslo3729");
  await expect(yt).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByRole("link", { name: /написать нам/i })).toHaveAttribute("href", "mailto:musin.rasull@mail.ru");
  await expect(page.locator(".contact__address")).toHaveText("musin.rasull@mail.ru");
  expect(await page.locator('a[href="#"]').count()).toBe(0);
});

test("PW-09 accessibility basics", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  const levels = await page.$$eval("h1,h2,h3", (hs) => hs.map((h) => +h.tagName[1]));
  for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
  expect(await page.$$eval("img", (is) => is.filter((i) => !i.getAttribute("alt")).length)).toBe(0);
  expect(await page.locator("html").getAttribute("lang")).toBe("ru");
});

test("PW-09b keyboard focus is visible on links", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop keyboard");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  expect(outline).not.toBe("none");
});

test("mobile menu: aria-expanded, Escape, close on select", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  const btn = page.getByRole("button", { name: /меню/i });
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await btn.click();
  await page.getByRole("link", { name: "Контакты" }).click();
  await expect(btn).toHaveAttribute("aria-expanded", "false");
});
