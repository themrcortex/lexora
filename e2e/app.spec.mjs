test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lexora.name", "آوا"));
});
import { offline } from "./persistent.mjs";
import { test, expect } from "@playwright/test";
import fs from "node:fs";
const demo = Array.from({ length: 50 }, (_, i) => ({
  id: "q" + i,
  topicId: "demo",
  lesson: "demo",
  stem: "demo " + i,
  correctAnswer: "yes",
  options: ["yes", "no"],
  explanationFa: "demo",
  category: "grammar",
  type: "choice",
  difficulty: "basic",
  lemma: "ab" + i,
  meaning: "demo" + i,
  example: "demo one",
}));
async function setup(p) {
  p.on("dialog", (d) => d.accept());
  await p.goto("./#settings");
  await p
    .locator("input[type=file]")
    .last()
    .setInputFiles({
      name: "demo.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(demo)),
    });
  await expect(p.getByText("ذخیره شد")).toBeVisible();
}
for (const [width, height] of [
  [390, 844],
  [820, 1180],
  [1440, 900],
])
  test("layout " + width, async ({ page: p }) => {
    await p.setViewportSize({ width, height });
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.goto("./");
    await p.locator(".hero").waitFor();
    for (const lang of ["fa", "en"]) {
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({
        path: "docs/" + lang + width + ".png",
        fullPage: true,
      });
      expect(
        await p.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      if (lang === "fa") await p.getByText("EN", { exact: true }).click();
      await p.waitForSelector("html[lang=en]");
    }
  });
offline("offline exam", async ({ page: p, context: c }) => {
  await setup(p);
  await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await c.setOffline(true);
  await p.goto("./#exams");
  await p.locator("select").selectOption("demo");
  await p.locator("input").fill("5");
  await p.getByText(/جامع/).click();
  await p.getByText("yes", { exact: true }).click();
  await p.waitForSelector("button.selected");
  await p.reload();
  await expect(p.locator("button.selected")).toHaveText("yes");
  await expect(p.locator("article")).toContainText("/50");
  await p.getByText("پایان").click();
  await expect(p.locator("main h2")).toHaveText("1 / 50");
  await p.reload();
  await expect(p.locator("main h2")).toHaveText("1 / 50");
  await p.goto("./#settings");
  const dl = p.waitForEvent("download");
  await p.getByText("پشتیبان", { exact: true }).click();
  const file = await (await dl).path();
  expect(JSON.parse(fs.readFileSync(file)).sessions.length).toBe(1);
  await p.locator("input[type=file]").first().setInputFiles(file);
  await expect(p.getByText("ذخیره شد")).toBeVisible();
});
test("tools", async ({ page: p }) => {
  await setup(p);
  await p.goto("./#notes");
  await p.locator("textarea").fill("<demo>");
  await p.getByText("ذخیره", { exact: true }).click();
  await p.getByText("<demo>").waitFor();
  await p.reload();
  await p.getByText("<demo>").waitFor();
  await p.goto("./#focus");
  await p.getByText("شروع").click();
  await p.getByText("مکث", { exact: true }).click();
  await p.goto("./#dictionary");
  await p.getByText("+ کارت").first().click();
  await p.getByText("✓ کارت").first().waitFor();
  await p.goto("./#flashcards");
  await p.getByText("ab0", { exact: true }).click();
  await p.getByText("خوب").click();
  await expect(p.locator("article.center")).toContainText("0 / 1");
  await p.goto("./#games");
  await p.locator("select").selectOption("demo");
  for (const mode of [
    "Word Builder",
    "Word Match",
    "Sentence Builder",
    "Grammar Rush",
  ]) {
    await p.getByText(mode).click();
    await expect(p.getByText("بعدی")).toBeVisible();
  }
  await p.getByText("yes", { exact: true }).click();
  await expect(p.locator("article")).toContainText("✓");
});
test("axe", async ({ page: p }) => {
  await p.goto("./");
  await p.locator(".hero").waitFor();
  await p.evaluate(fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8"));
  const issues = await p.evaluate(async () => (await axe.run()).violations);
  fs.writeFileSync("docs/axe.json", JSON.stringify(issues));
  expect(issues.map((a) => a.id)).toEqual([]);
});
test("personal entry", async ({ page: p }) => {
  await p.goto("./#settings");
  await p.locator("summary").click();
  for (const k of ["topic", "word", "meaning", "sentence"])
    await p.locator("[name=" + k + "]").fill("demo" + k);
  await p.locator(".creator button").click();
  await p.getByText("ذخیره شد").waitFor();
  await p.goto("./#flashcards");
  await p.getByText("demoword").click();
  await expect(p.getByText("demomeaning")).toBeVisible();
});
test("school cutoff and independent progress", async ({ page: p }) => {
  await p.goto("./#lessons");
  await p.goto("./#settings");
  await p.getByLabel("Last page").selectOption("47");
  await p.goto("./#lessons");
  await expect(p.locator("article[id]")).toHaveCount(11);
  await p.locator("article[id] a").first().click();
  await p.getByText("مطالعه کردم", { exact: true }).click();
  await p.waitForSelector("button[aria-pressed=true]");
  await p.goto("./#lessons");
  await expect(p.locator(".panel b")).toContainText("1 / 11");
  await p.reload();
  await expect(p.locator(".panel b")).toContainText("1 / 11");
  await p.goto("./#workbook");
  await expect(p.getByText("Simple sentences", { exact: true })).toBeVisible();
  await expect(p.getByText("Gerunds", { exact: true })).toHaveCount(0);
});
