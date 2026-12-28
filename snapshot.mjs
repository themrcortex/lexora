import { chromium } from "playwright";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await b.newPage({ reducedMotion: "reduce" });
const routes = [
  ...new Set(
    JSON.parse(fs.readFileSync("../audit/evidence/observations.json")).map(
      (x) => x.url.split("#")[1],
    ),
  ),
  "lesson/topic",
  "exam/session",
];
for (let width of [390, 820, 1440]) {
  await p.setViewportSize({ width, height: width === 820 ? 1180 : 900 });
  for (let route of routes) {
    await p.goto("http://127.0.0.1:4173/lexora/#" + route);
    await p.waitForSelector("main");
    await p.waitForTimeout(100);
    console.log(
      route,
      width,
      await p.evaluate(() => document.body.scrollWidth),
    );
    await p.screenshot({
      path: "docs/v31/before/" + width + "-" + route.replace("/", "-") + ".jpg",
      quality: 68,
      fullPage: true,
    });
  }
}
await b.close();
