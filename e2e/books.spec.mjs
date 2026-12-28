import { test, expect } from "@playwright/test";
test.use({ viewport: { width: 360, height: 800 } });
test("local book import, select, persistence, word pages and deletion", async ({
  page: p,
}) => {
  await p.goto("./#books");
  await p.getByText("کتاب‌های من", { exact: true }).click();
  const fixture = [Array(112).fill("Student"), Array(64).fill("Workbook")];
  fixture[1][26] = "My sample page";
  await p
    .locator("input[type=file]")
    .setInputFiles({
      name: "books.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(fixture)),
    });
  await p.locator("select").selectOption("227");
  await expect(p.locator("pre")).toHaveText("My sample page");
  await p.reload();
  await expect(p.locator("pre")).toHaveText("Student");
  await p.locator('a[href="#books:words"]').click();
  await p.locator("input[type=search]").fill("language");
  await p.locator("summary").first().click();
  await p.locator(".pages button").first().click();
  await p.goto("./#books:local");
  await p.getByText("حذف کتاب‌ها از مرورگر").click();
  await expect(p.locator("pre")).toHaveCount(0);
});
test("answer variants, audio and grammar", async ({ page: p }) => {
  await p.goto("./#books");
  await p.locator("form input").first().fill("۹.");
  await p.locator("form button").first().click();
  await expect(p.locator("form strong").first()).toContainText("درست");
  await p.locator('a[href="#books:listen"]').click();
  await p.locator(".sound button").first().click();
  await expect
    .poll(() =>
      p
        .locator("audio")
        .first()
        .evaluate((a) => a.currentTime),
    )
    .toBeGreaterThan(0);
  await p.locator('a[href="#lesson/topic:v2-1-6"]').first().click();
  await expect(p.locator("main")).toContainText("Countable");
});
for (const type of ["تستی", "پاسخ کوتاه"])
  test("timed exam " + type, async ({ page: p }) => {
    await p.goto("./#exams");
    await p.getByRole("button", { name: new RegExp(type) }).click();
    await expect(p.locator(".question")).toContainText("1/10");
    await expect(p.locator(".question")).not.toContainText("∞");
    if (type === "تستی") await expect(p.locator(".option")).toHaveCount(4);
    else await expect(p.locator(".question input")).toBeVisible();
  });
