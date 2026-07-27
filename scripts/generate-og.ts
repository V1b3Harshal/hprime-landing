import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

const DEFAULT_LIVE_URL = 'https://hprime.xyz/og';
const OUTPUT_LANDING = path.resolve('public/opengraph-image.png');
const OUTPUT_APP = path.resolve('../hprime-app/public/opengraph-image.png');

async function main(): Promise<void> {
  // Allow passing custom URL via CLI arg (e.g. npx tsx scripts/generate-og.ts https://hprime.xyz/og)
  const targetUrl = process.argv[2] || DEFAULT_LIVE_URL;

  console.log(`[OG Generator] Starting Playwright OpenGraph snapshot process for: ${targetUrl}`);

  console.log('[OG Generator] Launching Chromium...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 2,
  });

  console.log(`[OG Generator] Navigating to ${targetUrl}...`);
  await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30000 });

  console.log('[OG Generator] Waiting for web fonts and images...');
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 2000));

  console.log('[OG Generator] Capturing screenshot...');
  const element = await page.$('main');
  const target = element || page;
  await target.screenshot({
    path: OUTPUT_LANDING,
    type: 'png',
  });

  console.log(`[OG Generator] Saved OG image to ${OUTPUT_LANDING}`);

  // Copy to hprime-app as well if directory exists
  const appPublicDir = path.dirname(OUTPUT_APP);
  if (fs.existsSync(appPublicDir)) {
    fs.copyFileSync(OUTPUT_LANDING, OUTPUT_APP);
    console.log(`[OG Generator] Copied OG image to ${OUTPUT_APP}`);
  }

  await browser.close();
  console.log('[OG Generator] Complete! ✨');
}

main().catch((err: unknown) => {
  console.error('[OG Generator Error]:', err);
  process.exit(1);
});
