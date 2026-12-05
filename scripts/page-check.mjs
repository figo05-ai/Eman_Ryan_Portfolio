import { chromium } from "playwright-core";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const executablePath =
  process.env.CHROME_PATH ??
  path.join(
    process.env.HOME ?? "",
    ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome",
  );

const baseUrl = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:3100";
const outputDir = "/tmp/portfolio-pages";
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const routes = [
  "/",
  "/work",
  "/work/academy-aws-contabo-migration",
  "/labs",
  "/certifications",
  "/about",
  "/resume",
  "/contact",
  "/stories",
  "/not-a-real-page",
];

const widthResults = [];
const consoleErrors = [];

for (const width of [320, 390, 768, 1024, 1440]) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push({ width, url: page.url(), text: message.text() });
    }
  });
  page.on("pageerror", (error) => {
    consoleErrors.push({ width, url: page.url(), text: error.message });
  });

  for (const route of routes) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: "load" });
    await page.waitForTimeout(150);

    const result = await page.evaluate(() => {
      const html = document.documentElement;
      const images = [...document.querySelectorAll("img")];
      const h1s = [...document.querySelectorAll("h1")];
      return {
        title: document.title,
        h1Count: h1s.length,
        h1: h1s[0]?.textContent?.trim() ?? null,
        overflow: html.scrollWidth - window.innerWidth,
        imagesWithoutAlt: images.filter((img) => !img.getAttribute("alt")).length,
        bodyTextLength: document.body.innerText.length,
        description:
          document
            .querySelector('meta[name="description"]')
            ?.getAttribute("content") ?? null,
        canonical:
          document
            .querySelector('link[rel="canonical"]')
            ?.getAttribute("href") ?? null,
      };
    });

    widthResults.push({ width, route, ...result });
  }

  await context.close();
}

async function capture(route, label, width, height, fullPage = false) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${baseUrl}${route}`, { waitUntil: "load" });
  await page.evaluate(() => {
    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => element.classList.add("is-visible"));
  });
  await page.waitForTimeout(150);
  await page.screenshot({
    path: path.join(outputDir, `${label}.png`),
    fullPage,
  });
  await context.close();
}

for (const route of [
  "/work",
  "/work/academy-aws-contabo-migration",
  "/labs",
  "/certifications",
  "/about",
  "/resume",
  "/contact",
  "/stories",
]) {
  const label = route.replace(/^\//, "").replaceAll("/", "-") || "home";
  await capture(route, `desktop-${label}`, 1440, 900);
  await capture(route, `mobile-${label}`, 390, 844);
}

await capture(
  "/work/academy-aws-contabo-migration",
  "desktop-project-full",
  1440,
  900,
  true,
);

// Interaction checks
const interactionContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
});
const interactionPage = await interactionContext.newPage();
await interactionPage.goto(`${baseUrl}/`, { waitUntil: "load" });
await interactionPage
  .getByRole("button", { name: "Open menu" })
  .click();
await interactionPage.waitForSelector("dialog[open]");
await interactionPage.screenshot({
  path: path.join(outputDir, "mobile-menu.png"),
});
await interactionPage.keyboard.press("Escape");
const menuClosed = await interactionPage
  .locator("dialog[open]")
  .count()
  .then((count) => count === 0);
await interactionContext.close();

const filterContext = await browser.newContext({
  viewport: { width: 1440, height: 900 },
});
const filterPage = await filterContext.newPage();
await filterPage.emulateMedia({ reducedMotion: "reduce" });
await filterPage.goto(`${baseUrl}/work`, { waitUntil: "load" });
await filterPage.getByRole("button", { name: /^Production/ }).click();
await filterPage.waitForTimeout(150);
const filterResult = await filterPage.evaluate(() => ({
  url: window.location.href,
  countText: document.querySelector('[aria-live="polite"]')?.textContent,
  cards: document.querySelectorAll("#project-results a").length,
}));
await filterPage.screenshot({
  path: path.join(outputDir, "work-filter-production.png"),
});
await filterContext.close();

const diagramContext = await browser.newContext({
  viewport: { width: 1440, height: 900 },
});
const diagramPage = await diagramContext.newPage();
await diagramPage.emulateMedia({ reducedMotion: "reduce" });
await diagramPage.goto(
  `${baseUrl}/work/academy-aws-contabo-migration`,
  { waitUntil: "load" },
);
const diagram = diagramPage.locator('svg[role="group"]').first();
const nodeCount = await diagram.locator('[role="button"]').count();
await diagram.locator('[role="button"]').nth(2).click();
const detailText = await diagramPage
  .locator('[aria-live="polite"]')
  .last()
  .textContent();
await diagramPage.getByRole("button", { name: "List" }).click();
const listVisible = await diagramPage
  .getByRole("button", { name: "List" })
  .getAttribute("aria-pressed");
await diagramPage.screenshot({
  path: path.join(outputDir, "project-diagram.png"),
});
await diagramContext.close();

const contactContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
});
const contactPage = await contactContext.newPage();
await contactPage.goto(`${baseUrl}/contact`, { waitUntil: "load" });
const contactState = await contactPage.evaluate(() => {
  const submit = document.querySelector('button[type="submit"]');
  return {
    submitDisabled: submit ? submit.disabled : null,
    previewNotice: document.body.innerText.includes(
      "The form is in preview mode",
    ),
  };
});
await contactPage.screenshot({
  path: path.join(outputDir, "contact-mobile.png"),
});
await contactContext.close();

await browser.close();

const issues = widthResults.filter(
  (result) =>
    result.overflow > 0 ||
    result.h1Count !== 1 ||
    result.imagesWithoutAlt > 0 ||
    result.bodyTextLength < 100,
);

console.log(JSON.stringify({
  issues,
  consoleErrors,
  filterResult,
  diagram: { nodeCount, detailText, listVisible },
  contactState,
  menuClosed,
}, null, 2));
