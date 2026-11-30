import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});

for (const [w, h] of [[1440, 900], [768, 1024], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.setDefaultNavigationTimeout(120000);
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3000);
  const info = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    if (!h1) return { missing: true };
    const rect = h1.getBoundingClientRect();
    const chain = [];
    let el = h1;
    for (let i = 0; i < 5 && el; i++) {
      const cs = getComputedStyle(el);
      chain.push({
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 90),
        opacity: cs.opacity,
        transform: cs.transform,
        display: cs.display,
        visibility: cs.visibility,
        overflow: cs.overflow,
        rect: { x: Math.round(el.getBoundingClientRect().x), y: Math.round(el.getBoundingClientRect().y), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) },
      });
      el = el.parentElement;
    }
    return { rect: { x: rect.x, y: rect.y, w: rect.width, h: rect.height }, chain };
  });
  console.log(w, h, JSON.stringify(info, null, 1));
  await page.close();
}
await browser.close();
