const port = Number(process.env.PORT || 4173);
const browserName = process.env.BROWSER || "chromium";
export default {
  testDir: "e2e",
  timeout: 60000,
  workers: 1,
  use: {
    browserName,
    baseURL: "http://127.0.0.1:" + port + "/lexora/",
    launchOptions:
      browserName === "chromium"
        ? {
            executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
            args: ["--no-sandbox"],
          }
        : {},
  },
  webServer: { command: "node serve.mjs", port },
};
