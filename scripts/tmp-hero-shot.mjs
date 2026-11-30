import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.setDefaultNavigationTimeout(180000);
page.setDefaultTimeout(180000);
await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
await page.waitForFunction(
  () => {
    const h = document.querySelector("h1");
    return h && getComputedStyle(h).opacity === "1";
  },
  null,
  { timeout: 120000 },
);
await page.waitForTimeout(800);

async function shoot(w, h, name) {
  await page.setViewportSize({ width: w, height: h });
  await page.waitForTimeout(900);
  await page.screenshot({ path: name });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(name, "overflow:", overflow);
}

await shoot(1440, 900, "hero-1440-1.png");
await page.locator('button[aria-label="View Look 02"]').click({ force: true });
await page.waitForTimeout(1500);
await shoot(1440, 900, "hero-1440-2.png");
await page.locator('button[aria-label="View Look 01"]').click({ force: true });
await page.waitForTimeout(1200);
await shoot(2560, 1080, "hero-wide.png");
await shoot(390, 844, "hero-mobile.png");
await shoot(768, 1024, "hero-tablet.png");
await browser.close();
