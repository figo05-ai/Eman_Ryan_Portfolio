import { chromium } from "playwright-core";
import path from "node:path";

const executablePath =
  process.env.CHROME_PATH ??
  path.join(
    process.env.HOME ?? "",
    ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome",
  );

const baseUrl = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:3100";
const outputDir = process.env.OUTPUT_DIR ?? "/tmp/portfolio-qa";

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

async function capture(width, height, label) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.evaluate(() => {
    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => element.classList.add("is-visible"));
  });

  await page.screenshot({
    path: path.join(outputDir, `${label}-full.png`),
    fullPage: true,
  });

  const sections = [
    "work",
    "how-i-work",
    "stories",
    "skills",
    "credentials",
    "about",
    "contact",
  ];

  for (const section of sections) {
    const locator = page.locator(`#${section}`);
    if ((await locator.count()) === 0) continue;
    await locator.screenshot({
      path: path.join(outputDir, `${label}-${section}.png`),
    });
  }

  await page.close();
}

await capture(1440, 900, "desktop");
await capture(390, 844, "mobile");
await browser.close();
console.log(`Screenshots written to ${outputDir}`);
