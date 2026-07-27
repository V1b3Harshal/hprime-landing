import { chromium } from 'playwright';
import { spawn, ChildProcess } from 'child_process';
import path from 'path';
import fs from 'fs';

const PORT = 4501;
const LOCAL_URL = `http://localhost:${PORT}/og`;
const OUTPUT_LANDING = path.resolve('public/opengraph-image.png');
const OUTPUT_APP = path.resolve('../hprime-app/public/opengraph-image.png');

async function isServerRunning(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.ok || res.status < 500;
  } catch {
    return false;
  }
}

async function main(): Promise<void> {
  const targetUrl = process.argv[2] || LOCAL_URL;
  let previewServer: ChildProcess | null = null;

  console.log(`[OG Generator] Target URL: ${targetUrl}`);

  // If targeting localhost and server is not running, build & start astro preview (production mode - no dev tools)
  if (targetUrl.includes('localhost')) {
    const running = await isServerRunning(targetUrl);
    if (!running) {
      console.log('[OG Generator] Building production static files to ensure no dev toolbar is included...');
      await new Promise<void>((resolve, reject) => {
        const buildProc = spawn('npx', ['astro', 'build'], { stdio: 'inherit', shell: true });
        buildProc.on('close', (code: number | null) => (code === 0 ? resolve() : reject(new Error(`Astro build failed with code ${code}`))));
      });

      console.log(`[OG Generator] Starting production preview server on port ${PORT}...`);
      previewServer = spawn('npx', ['astro', 'preview', '--port', String(PORT)], {
        stdio: 'inherit',
        shell: true,
      });

      let attempts = 0;
      while (!(await isServerRunning(targetUrl)) && attempts < 15) {
        await new Promise((r) => setTimeout(r, 1000));
        attempts++;
      }
    }
  }

  try {
    console.log('[OG Generator] Launching Chromium...');
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 2,
    });

    console.log(`[OG Generator] Navigating to ${targetUrl}...`);
    await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30000 });

    // Explicitly hide any dev toolbar element if present
    await page.addStyleTag({ content: 'astro-dev-toolbar, #astro-dev-toolbar { display: none !important; opacity: 0 !important; visibility: hidden !important; }' });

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

    console.log(`[OG Generator] Saved clean OG image to ${OUTPUT_LANDING}`);

    if (fs.existsSync(path.dirname(OUTPUT_APP))) {
      fs.copyFileSync(OUTPUT_LANDING, OUTPUT_APP);
      console.log(`[OG Generator] Copied clean OG image to ${OUTPUT_APP}`);
    }

    await browser.close();
  } finally {
    if (previewServer) {
      console.log('[OG Generator] Stopping preview server...');
      previewServer.kill();
    }
  }

  console.log('[OG Generator] Complete! ✨');
}

main().catch((err: unknown) => {
  console.error('[OG Generator Error]:', err);
  process.exit(1);
});
