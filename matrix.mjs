import { chromium, webkit, firefox } from "playwright";
import fs from "node:fs";
const root = "docs/v31/",
  engine = process.argv[2] || "chromium",
  base = "http://127.0.0.1:4173/lexora/";
const b = await { chromium, webkit, firefox }[engine].launch(
    engine === "chromium"
      ? {
          executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
          args: ["--no-sandbox"],
        }
      : {},
  ),
  out = root + engine + ".jsonl";
fs.writeFileSync(out, "");
const routes =
  "dashboard menu books lessons flashcards focus exams pairs dictionary games notes mistakes analytics settings vocabulary grammar reading writing conversation workbook pronunciation results lesson/topic exam/session".split(
    " ",
  );
const topics = JSON.parse(fs.readFileSync("curriculum-map.json")).topics;
const profiles = [
  [390, 844],
  [820, 1180],
  [1440, 900],
  [360, 800],
  [430, 932],
  [768, 1024],
  [1180, 820],
  [1024, 768],
];
for (const [width, height] of profiles) {
  const p = await b.newPage({
    viewport: { width, height },
    hasTouch: width < 1440,
    reducedMotion: "reduce",
  });
  p.on("pageerror", (e) => console.log("error", e.message));
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 135));
  });
  await p.addInitScript(()=>localStorage.setItem("lexora.name","آوا"));
await p.goto(base + "#settings");
  await p.locator("summary").waitFor();
  for (const [en, theme] of [
    [false, "light"],
    [true, "dark"],
    [true, "light"],
    [false, "dark"],
  ]) {
    await p.evaluate(
      async ({ en, theme }) => {
        const db = await new Promise((ok, no) => {
          const a = indexedDB.open("lexora");
          a.onsuccess = () => ok(a.result);
          a.onerror = no;
        });
        await new Promise((ok) => {
          const tx = db.transaction("data", "readwrite"),
            os = tx.objectStore("data");
          const v = {
            version: 3,
            rev: 1,
            en,
            motion: false,
            theme,
            scope: "",
            bank: [],
            notes: [],
            studied: [],
            cards: {},
            sessions: [],
            logs: [],
            rewards: [],
            focus: { minutes: 25, left: 1500000, end: 0, start: 0, eyes: 20 },
          };
          if (en) {
            v.notes.push({
              id: "demo",
              body: "Practice the past participle.",
              topic: "demo",
              time: Date.now(),
            });
            v.cards.qClay31_1 = {
              ease: 2.5,
              count: 0,
              interval: 0,
              lapses: 0,
              due: 0,
              star: true,
            };
            v.sessions.push({
              id: "demo",
              keys: ["qClay31_1"],
              seed: 1,
              answers: { qClay31_1: "test" },
              flags: [],
              self: {},
              practice: false,
              end: 0,
              done: Date.now(),
            });
          }
          os.put(v, "app");
          tx.oncomplete = ok;
        });
        db.close();
        const c = new BroadcastChannel("lexora");
        c.postMessage(true);
        c.close();
      },
      { en, theme },
    );
    await p.waitForSelector(
      "html[lang=" + (en ? "en" : "fa") + "] [data-theme=" + theme + "]",
    );
    for (const r of [
      ...routes,
      ...(width === 390 && !en && theme === "light"
        ? topics.map((t) => "lesson/topic:" + t.id)
        : []),
    ]) {
      await p.evaluate(async (r) => {
        location.hash = r;
        await new Promise((ok) =>
          requestAnimationFrame(() => requestAnimationFrame(ok)),
        );
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((im) => im.decode().catch(() => {})),
        );
      }, r);
      const result = await p.evaluate(() => ({
        title: document.querySelector("h1")?.innerText,
        overflow: document.documentElement.scrollWidth - innerWidth,
        broken: [...document.images].filter((im) => !im.naturalWidth).length,
        dir: document.documentElement.dir,
      }));
      const file =
        "after/" +
        engine +
        "-" +
        width +
        "-" +
        theme +
        "-" +
        (en ? "en" : "fa") +
        "-" +
        r.replaceAll(/[:/]/g, "-") +
        ".jpg";
      const shot =
        engine === "chromium" &&
        (!en || (theme === "dark" && [390, 820, 1440].includes(width)));
      if (shot)
        await p.screenshot({ path: root + file, quality: 65, fullPage: false });
      const pass =
        result.overflow <= 1 &&
        result.title &&
        result.broken === 0 &&
        result.dir === (en ? "ltr" : "rtl");
      fs.appendFileSync(
        out,
        JSON.stringify({
          date: new Date(),
          engine,
          version: b.version(),
          width,
          height,
          en,
          theme,
          url: p.url(),
          fixture: en ? "demo" : "fresh",
          file: shot ? file : null,
          ...result,
          pass,
        }) + "\n",
      );
      if (!pass) console.log(width, r, result);
    }
  }
  await p.close();
  console.log(width);
}
await b.close();
