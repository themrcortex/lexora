import { chromium } from "playwright";
import fs from "node:fs";
const root = "docs/v31/",
  base = "http://127.0.0.1:" + (process.env.PORT || 4173) + "/lexora/";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [],
  requests = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
p.on("request", (req) => {
  if (!req.url().startsWith(base)) requests.push(req.url());
});
await p.addInitScript({
  content:
    fs.readFileSync("node_modules/web-vitals/dist/web-vitals.iife.js", "utf8") +
    "\nwindow.webVitals=webVitals;",
});
await p.addInitScript(()=>localStorage.setItem("lexora.name","آوا"));
await p.goto(base + "#dashboard");
await p.locator(".hero").waitFor();
await p.evaluate(() => {
  window.metrics = {};
  for (const k of ["onCLS", "onLCP", "onINP"])
    webVitals[k]((x) => (metrics[x.name] = x.value), {
      reportAllChanges: true,
    });
});
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(1000);
await p.evaluate(() => {
  window.times = [];
  requestAnimationFrame(function f(t) {
    times.push(t);
    if (times.length < 80) requestAnimationFrame(f);
  });
});
await p.locator('a[href="#menu"]').first().click();
await p.locator(".tiles").first().waitFor();
await p.waitForFunction(() => times.length >= 80);
await p.waitForTimeout(500);
const result = await p.evaluate(() => ({
  metrics,
  fps: 79000 / (times[79] - times[0]),
  maxGap: Math.max(...times.slice(1).map((t, i) => t - times[i])),
}));
fs.writeFileSync(
  root + "performance.json",
  JSON.stringify(
    { result, version: browser.version(), date: new Date() },
    null,
    2,
  ),
);
await p.emulateMedia({ reducedMotion: "reduce" });
await p.evaluate(fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8"));
const reports = {};
for (const route of "dashboard menu books lessons flashcards focus exams pairs dictionary games notes mistakes analytics settings vocabulary grammar reading writing conversation workbook pronunciation results lesson/topic:v2-1-6 exam/session".split(
  " ",
)) {
  await p.goto(base + "#" + route);
  await p.waitForTimeout(150);
  reports[route] = await p.evaluate(async () =>
    (await axe.run()).violations.map((v) => [
      v.id,
      v.impact,
      v.nodes.length,
      v.nodes[0].target,
      v.nodes[0].failureSummary,
    ]),
  );
  fs.writeFileSync(
    root + "axe-routes.json",
    JSON.stringify({ errors, requests, reports }, null, 2),
  );
}
await browser.close();
