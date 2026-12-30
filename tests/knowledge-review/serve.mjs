import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { renderReview } from "../../scripts/review-knowledge.mjs";

const files = await renderReview();
files.set("review.css", await readFile(new URL("./review.css", import.meta.url)));
const host = "127.0.0.1";
const port = 4352;
createServer((request, response) => {
  const name = request.url?.slice(1).split("?")[0].replace(/\/$/u, "") || "glossary";
  const body = files.get(name) ?? files.get(name + "/index.html");
  if (!body || request.method !== "GET" || request.headers.host !== host + ":" + port) {
    response.writeHead(404, { "Content-Type": "text/plain" }).end("Review page unavailable");
    return;
  }
  const type = name.endsWith(".js")
    ? "text/javascript"
    : name.endsWith(".vtt")
      ? "text/vtt"
      : name.endsWith(".css")
        ? "text/css"
        : name.endsWith(".wav")
          ? "audio/wav"
          : "text/html; charset=utf-8";
  response.writeHead(200, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "Content-Security-Policy":
      "default-src 'none'; style-src 'self'; script-src 'self'; media-src 'self'; base-uri 'none'; frame-ancestors 'none'",
  });
  response.end(body);
}).listen(port, host, () => console.log("Knowledge review on http://127.0.0.1:4352/glossary"));
