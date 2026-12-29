import { test, expect } from "@playwright/test";
import fs from "node:fs";
const all = JSON.parse(fs.readFileSync("bank.json"));
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lexora.name", "آوا"));
  await page.setViewportSize({ width: 375, height: 812 });
});
test("path to pictures, feedback, retry and progress", async ({ page: p }) => {
  await p.goto("./");
  await expect(p.locator(".stop")).toHaveCount(11);
  await p.locator(".switcher button").last().click();
  await expect(p.locator(".unitHead h2")).toContainText("هنر");
  await p.locator(".switcher button").first().click();
  await p.locator(".stop a").nth(2).click();
  await p.locator(".train").click();
  await expect(p.locator(".pictureGrid img")).toHaveCount(4);
  for (let i = 0; i < 5; i++) {
    const a = p.locator(".question");
    await expect(a.locator("bdi").first()).toHaveText(i + 1 + "/5");
    const text = await a.locator("h2").textContent();
    const item = all.find((x) => x.stem === text);
    if (item.options.length)
      await a
        .getByText(
          i
            ? item.correctAnswer
            : item.options.find((o) => o !== item.correctAnswer),
          { exact: true },
        )
        .click();
    else await a.locator("input").fill(item.correctAnswer);
    if (!item.options.length) await a.locator("input").press("Enter");
    await expect(a.locator(i ? ".right" : ".wrong")).toBeVisible();
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(375);
    const sheet = a.locator(".practice-sheet");
    await expect(sheet.getByRole("button")).toBeFocused();
    await expect
      .poll(() =>
        sheet.evaluate((element) => element.getBoundingClientRect().bottom),
      )
      .toBeLessThanOrEqual(813);
    if (i === 0) {
      await p.reload();
      await expect(sheet).toBeVisible();
    }
    await expect(a.locator("fieldset")).toHaveJSProperty("disabled", true);
    await expect(
      a.locator("fieldset button,fieldset input").first(),
    ).toBeDisabled();
    await a.locator(".primary").click();
  }
  await expect(p.locator("main h2")).toHaveText("4 / 5");
  await p.getByText(/رفع اشتباه/).click();
  await expect(p.locator(".question bdi").first()).toHaveText("1/1");
  await p.goto("./#dashboard");
  await expect(p.locator(".stop .done")).toHaveCount(1);
});
test("word tiles can be removed then used to finish a sentence", async ({
  page: p,
}) => {
  await p.goto("./#lesson/topic:v2-2-10");
  await p.locator(".train").click();
  await p.locator(".answerList button").first().click();
  await p.locator(".answerList .example button").click();
  await expect(p.locator(".answerList .example button")).toHaveCount(0);
  const stem = await p.locator(".question h2").textContent();
  const q = all.find((q) => q.stem === stem);
  for (const word of q.correctAnswer.split(" "))
    await p.locator(".answerList").getByText(word, { exact: true }).click();
  await expect(p.locator(".answerList .example button")).toHaveCount(
    q.correctAnswer.split(" ").length,
  );
  await p.locator(".question .primary").click();
  await expect(p.locator(".right")).toBeVisible();
});
test("five real word pairs, reward once per word", async ({ page: p }) => {
  await p.goto("./#pairs");
  const left = p.locator(".pairGrid>div").first().locator("button");
  await expect(left).toHaveCount(5);
  for (const lemma of await left.allTextContents()) {
    const q = all.find((q) => q.lemma === lemma);
    await p.locator(".pairGrid").getByText(lemma, { exact: true }).click();
    await p.locator(".pairGrid").getByText(q.meaning, { exact: true }).click();
  }
  await expect(p.locator(".matched")).toHaveCount(10);
  await expect(p.locator(".xp")).toContainText("50 XP");
});
