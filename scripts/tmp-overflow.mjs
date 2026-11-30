import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
page.setDefaultNavigationTimeout(180000);
await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(4000);
const res = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  document.querySelectorAll("*").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 || r.left < -1) {
      bad.push({
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 120),
        left: Math.round(r.left),
        right: Math.round(r.right),
        w: Math.round(r.width),
      });
    }
  });
  return { vw, scrollW: document.documentElement.scrollWidth, bad: bad.slice(0, 25) };
});
console.log(JSON.stringify(res, null, 1));
await browser.close();
