import http from "node:http";
import fs from "node:fs";
const types = {
  webp: "image/webp",
  svg: "image/svg+xml",
  wav: "audio/wav",
  js: "text/javascript",
  css: "text/css",
  html: "text/html",
  woff2: "font/woff2",
  woff: "font/woff",
  webmanifest: "application/manifest+json",
  png: "image/png",
};
http
  .createServer((req, res) => {
    const path = new URL(req.url, "http://localhost").pathname.replace(
        /^\/lexora\//,
        "/",
      ),
      file = "dist" + (path === "/" ? "/index.html" : path);
    if (
      !/^dist\/[\w./-]+$/.test(file) ||
      file.includes("..") ||
      !fs.statSync(file, { throwIfNoEntry: false })?.isFile()
    ) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader(
      "Content-Type",
      types[file.split(".").pop()] || "application/octet-stream",
    );
    fs.createReadStream(file).pipe(res);
  })
  .listen(Number(process.env.PORT || 4173), "127.0.0.1", () =>
    console.log("http://127.0.0.1:" + (process.env.PORT || 4173) + "/"),
  );
