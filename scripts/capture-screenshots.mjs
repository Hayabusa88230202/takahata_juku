import { chromium, devices } from 'playwright';
import fs from 'node:fs/promises';

const baseUrl = process.env.BASE_URL ?? 'http://127.0.0.1:3000';
const pages = ['/', '/courses', '/schedule', '/seasonal', '/about', '/classroom', '/faq', '/contact'];

async function captureDesktop(browser) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1800 } });
  const page = await context.newPage();

  for (const route of pages) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
    await page.screenshot({
      path: `review-screenshots/desktop${route === '/' ? '/home' : route}.png`,
      fullPage: true
    });
  }

  await context.close();
}

async function captureMobile(browser) {
  const context = await browser.newContext({ ...devices['iPhone 12'] });
  const page = await context.newPage();

  for (const route of pages) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
    await page.screenshot({
      path: `review-screenshots/mobile${route === '/' ? '/home' : route}.png`,
      fullPage: true
    });
  }

  await context.close();
}

await fs.mkdir('review-screenshots/desktop', { recursive: true });
await fs.mkdir('review-screenshots/mobile', { recursive: true });

const browser = await chromium.launch({ headless: true });
await captureDesktop(browser);
await captureMobile(browser);
await browser.close();

console.log('Screenshots saved to review-screenshots/desktop and review-screenshots/mobile');
