import { offline } from "./persistent.mjs";
import { test, expect } from "@playwright/test";
import fs from "node:fs";
const bank = JSON.parse(fs.readFileSync("bank.json"));
test.beforeEach(({ page: p }) => {
  p.on("dialog", (d) => d.accept());
});
const exact = (p, name) => p.getByText(name, { exact: true });
test("actual topic to 5 answers, reload, mistakes and review", async ({
  page: p,
}) => {
  await p.goto("./#lesson/topic:v2-1-1");
  await exact(p, "آزمون ۵ سؤالی").click();
  const article = p.locator(".question");
  for (let i = 0; i < 5; i++) {
    await expect(article.locator("bdi")).toHaveText(i + 1 + "/5");
    const stem = await article.locator("h2").innerText();
    const q = bank.find((q) => q.stem === stem);
    await exact(
      article,
      i === 0 ? q.options.find((o) => o !== q.correctAnswer) : q.correctAnswer,
    ).click();
    await expect(article.locator(".selected")).toHaveCount(1);
    if (i === 2) {
      await p.reload();
      await expect(article.locator(".selected")).toHaveText(q.correctAnswer);
    }
    if (i !== 4) await exact(article, "بعدی").click();
  }
  await exact(article, "پایان").click();
  await expect(p.locator("h2")).toHaveText("4 / 5");
  await p.locator('main a[href="#mistakes"]').click();
  await expect(p.locator("main article")).toHaveCount(1);
  await p.getByText(/مرور 1/).click();
  await expect(article.locator("bdi")).toHaveText("1/1");
});
test("bundled 50 timed answers and resume", async ({ page: p }) => {
  await p.goto("./#exams");
  await p.locator("input").fill("10");
  await p.getByText(/جامع/).click();
  await expect(p.locator(".question")).toContainText("1/50");
  const answer = p.locator(".option").first();
  if (await answer.count()) {
    await answer.click();
    await expect(p.locator(".selected.option")).toHaveCount(1);
  }
  await exact(p, "بعدی").click();
  await expect(p.locator(".question bdi")).toHaveText("2/50");
  await p.reload();
  await expect(p.locator(".question bdi")).toHaveText("2/50");
  await expect(p.locator(".question")).toContainText(/5\d\ds|600s/);
  await exact(p, "پایان").click();
  await expect(p.locator("main article")).toHaveCount(50);
});
test("dictionary no-match, local audio, keyboard flip, persisted due", async ({
  page: p,
}) => {
  await p.goto("./#dictionary");
  const input = p.getByLabel("Search");
  await input.fill("nomatchxyz");
  await exact(p, "واژه‌ای پیدا نشد").waitFor();
  await input.fill("book");
  const first = p.locator(".words article").first();
  await expect(first).toContainText("کتاب");
  await first.getByLabel("پخش دوباره").click();
  await expect
    .poll(() => first.locator("audio").evaluate((a) => a.currentTime))
    .toBeGreaterThan(0);
  await first.getByText("+ کارت").click();
  await first.getByText("✓ کارت").waitFor();
  await p.goto("./#flashcards");
  await p.locator(".deck").press("Enter");
  await exact(p, "خوب").waitFor();
  await p.locator(".deck").press("3");
  await expect(p.locator(".center h2")).toHaveText("0 / 1");
  await p.reload();
  await expect(p.locator(".center h2")).toHaveText("0 / 1");
});
test("four games score once each", async ({ page: p }) => {
  await p.goto("./#games");
  for (const [mode, answer] of [
    ["Word Builder", [..."book"]],
    ["Word Match", ["کتاب"]],
    ["Sentence Builder", "I left my book on the train.".split(" ")],
    ["Grammar Rush", ["many"]],
    ["Word Builder", [..."book"]],
  ]) {
    await exact(p, mode).click();
    for (const w of answer)
      await p
        .locator("article div[dir=ltr] button:enabled")
        .filter({ hasText: new RegExp("^" + w + "$") })
        .first()
        .click();
    await expect(p.locator("article [role=status]")).toContainText("✓");
  }
  await expect(p.locator("header .xp")).toContainText("40 XP");
});
test("navigation and settings persistence, invalid import retains notes", async ({
  page: p,
}) => {
  await p.goto("./#menu");
  await p.locator('main a[href="#notes"]').click();
  await p.locator("textarea").fill("My first note");
  await exact(p, "ذخیره").click();
  await exact(p, "ویرایش").click();
  await p.locator("textarea").fill("Edited text");
  await exact(p, "ذخیره").click();
  await exact(p, "Edited text").waitFor();
  await p.goBack();
  await p.locator(".tiles").first().waitFor();
  await p.goForward();
  await exact(p, "Edited text").waitFor();
  await p.goto("./#settings");
  await p
    .locator("input[type=file]")
    .first()
    .setInputFiles({
      name: "invalid.json",
      mimeType: "application/json",
      buffer: Buffer.from("{}"),
    });
  await p.getByText(/فایل نامعتبر/).waitFor();
  await exact(p, "تیره").click();
  await p.locator("header button").click();
  await p.waitForSelector("html[lang=en] [data-theme=dark]");
  await p.reload();
  await p.waitForSelector("html[lang=en] [data-theme=dark]");
  await p.goto("./#notes");
  await exact(p, "Edited text").waitFor();
  await exact(p, "Delete").click();
  await expect(exact(p, "Edited text")).toHaveCount(0);
  await p.goto("./#invalid");
  await p.locator(".hero").waitFor();
});
test("rapid deep links, focus restoration, blocked simulation", async ({
  page: p,
}) => {
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("./#focus");
  await exact(p, "شروع").click();
  await exact(p, "مکث").waitFor();
  await p.reload();
  await exact(p, "مکث").click();
  await exact(p, "شروع").waitFor();
  for (const k of [
    "notes",
    "exams",
    "menu",
    "focus",
    "games",
    "flashcards",
    "menu",
    "dashboard",
    "exams",
  ])
    await p.goto("./#" + k);
  await p.getByText(/شبیه‌ساز/).waitFor();
  expect(errors).toEqual([]);
});
offline(
  "installed cache includes speech and manifest, offline topic survives cold reload",
  async ({ page: p, context: c }) => {
    await p.goto("./#lesson/topic:v2-1-8");
    await p.locator("audio").waitFor({ state: "attached" });
    await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    const data = await p.evaluate(async () => {
      const manifest = await (await fetch("./manifest.webmanifest")).json();
      const urls = (
        await (
          await caches.open(
            (await caches.keys()).find((k) => k.startsWith("lexora-")),
          )
        ).keys()
      ).map((q) => q.url);
      return {
        display: manifest.display,
        audio: urls.filter((u) => u.includes("/speech/")).length,
        icons: manifest.icons.length,
      };
    });
    expect(data.display).toBe("standalone");
    expect(data.icons).toBeGreaterThanOrEqual(2);
    expect(data.audio).toBe(195);
    await c.setOffline(true);
    await p.reload();
    await p.getByLabel("پخش دوباره").click();
    await expect
      .poll(() => p.locator("audio").evaluate((a) => a.currentTime))
      .toBeGreaterThan(0);
  },
);
test("keyboard, formula and deep link fallback", async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto("./#lesson/topic:v2-2-6");
  await p.locator(".formula button").press("Enter");
  await expect(p.locator(".formula small")).toHaveCount(3);
  await expect(p.locator(".motion")).toHaveCount(0);
  await p.goto("./#lesson/topic:missing");
  await expect(p.locator("main a.primary")).toHaveAttribute("href", "#lessons");
});
