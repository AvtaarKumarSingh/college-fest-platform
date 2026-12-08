import { chromium } from "@playwright/test";
import fs from "node:fs";

fs.mkdirSync("artifacts", { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.setDefaultTimeout(10000);
page.on("pageerror", (error) => console.log("PAGE ERROR:", error.message));
await page.goto("http://localhost:5173", { waitUntil: "domcontentloaded" });
const skip = page.getByRole("button", { name: /skip intro/i });
if (await skip.isVisible()) await skip.click();
await page.waitForTimeout(1000);
await page.screenshot({ path: "artifacts/home-desktop.png", timeout: 15000 });
for (const width of [1440, 1024, 768, 390, 320]) {
  await page.setViewportSize({ width, height: 850 });
  for (const route of ["/about", "/events", "/merch", "/register", "/register/mun"]) {
    await page.goto(`http://localhost:5173/#${route}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(450);
    const report = await page.evaluate(() => ({
      width: innerWidth,
      scroll: document.documentElement.scrollWidth,
      offenders: [...document.querySelectorAll("h1,h2,h3,input,select,nav,button")]
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && (rect.right > innerWidth + 2 || rect.left < -2);
        })
        .slice(0, 5)
        .map((el) => ({
          tag: el.tagName,
          text: el.textContent?.slice(0, 40),
          left: Math.round(el.getBoundingClientRect().left),
          right: Math.round(el.getBoundingClientRect().right),
        })),
    }));
    if (report.scroll > width || report.offenders.length) console.log(route, JSON.stringify(report));
  }
}
await page.screenshot({ path: "artifacts/mun-mobile.png", timeout: 15000 });
await browser.close();