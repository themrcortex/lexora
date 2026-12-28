import { test, expect } from "@playwright/test";
test("slides, name, 15-minute eye reminders and return", async ({
  page: p,
}) => {
  await p.clock.install();
  await p.goto("./");
  for (let i = 0; i < 2; i++)
    await p.getByText("بعدی", { exact: true }).click();
  const start = p.getByText("شروع اپلیکیشن");
  await expect(start).toBeDisabled();
  await p.getByLabel("نام", { exact: true }).fill("صبا");
  await start.click();
  await expect(p.locator("h1")).toContainText("صبا");
  await p.clock.fastForward(890000);
  await expect(p.locator("dialog")).toBeHidden();
  await p.goto("./#lessons");
  await p.clock.fastForward(11000);
  await expect(p.locator("dialog")).toBeVisible();
  await p.locator("dialog button").click();
  await p.clock.fastForward(901000);
  await expect(p.locator("dialog")).toBeVisible();
  await p.reload();
  await expect(p.locator(".panel")).toBeVisible();
});
test("practice has a single forward action and feedback", async ({
  page: p,
}) => {
  await p.addInitScript(() => localStorage.setItem("lexora.name", "آوا"));
  await p.goto("./#exams");
  await p.locator(".wide").click();
  await expect(p.locator(".question")).toContainText("1/5");
  await expect(p.getByLabel("نشان کردن")).toHaveCount(0);
});
