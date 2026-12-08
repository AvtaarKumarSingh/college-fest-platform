import { createServer } from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const contentTypes = { ".html": "text/html", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".m4a": "audio/mp4" };
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, "http://localhost").pathname;
    const file = path.join(process.cwd(), "dist", pathname === "/" ? "index.html" : pathname);
    const body = await fs.readFile(file);
    response.writeHead(200, { "content-type": contentTypes[path.extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end();
  }
});

await new Promise((resolve) => server.listen(4175, "127.0.0.1", resolve));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
const localFailures = [];
let audioRequests = 0;
page.on("pageerror", (error) => errors.push(error.message));
page.on("request", (request) => { if (request.url().endsWith("audio.m4a")) audioRequests++; });
page.on("response", (response) => { if (response.url().startsWith("http://127.0.0.1:4175") && response.status() >= 400) localFailures.push(response.url()); });

try {
  await fs.mkdir("artifacts", { recursive: true });
  await page.goto("http://127.0.0.1:4175", { waitUntil: "domcontentloaded" });
  const skip = page.getByRole("button", { name: /skip intro/i });
  if (await skip.isVisible()) await skip.click();
  await page.waitForTimeout(1100);
  await page.mouse.move(24, 880);
  await page.screenshot({ path: "artifacts/refined-home-desktop.png", timeout: 15000 });
  for (const route of ["/about", "/events", "/merch", "/faqs", "/register/mun"]) {
    await page.goto(`http://127.0.0.1:4175/#${route}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);
    if (await page.locator("#main-content").count() !== 1) throw new Error(`${route}: missing main landmark`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://127.0.0.1:4175/#/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "artifacts/refined-home-mobile.png", timeout: 15000 });
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.waitForTimeout(350);
  await page.screenshot({ path: "artifacts/refined-mobile-navigation.png", timeout: 15000 });
  if (audioRequests !== 0) throw new Error("Soundtrack fetched before user opted in");
  if (errors.length || localFailures.length) throw new Error(JSON.stringify({ errors, localFailures }));
  console.log("Production smoke check passed: routes render, local assets resolve, mobile menu opens, and audio stays deferred.");
  console.log(`Initial HTML bundle: ${((await fs.stat("dist/index.html")).size / 1024).toFixed(0)} KB`);
} finally {
  await browser.close();
  server.close();
}