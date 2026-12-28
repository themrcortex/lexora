import { test, firefox, webkit } from "@playwright/test";
// Private Firefox and WebKit contexts can suppress Service Worker activation.
// Use a new disposable profile for each offline case.
export const offline = test.extend({
  context: async ({ browserName, baseURL, context }, use) => {
    if (browserName === "chromium") return use(context);
    const persistent = await { webkit, firefox }[
      browserName
    ].launchPersistentContext("", {
      headless: true,
      baseURL,
      acceptDownloads: true,
    });
    try {
      await use(persistent);
    } finally {
      await persistent.close();
    }
  },
});
