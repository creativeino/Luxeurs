import { chromium } from "playwright-core";
const [url, out, w, h, y] = process.argv.slice(2);
const browser = await chromium.launch({
  executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
});
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
await page.goto(url, { waitUntil: "networkidle" });
const height = await page.evaluate(() => document.body.scrollHeight);
for (let i = 0; i < height; i += 600) {
  await page.evaluate((v) => scrollTo(0, v), i);
  await page.waitForTimeout(80);
}
await page.evaluate((v) => scrollTo(0, v), +y);
await page.waitForTimeout(1200);
await page.screenshot({ path: out });
console.log(height);
await browser.close();
