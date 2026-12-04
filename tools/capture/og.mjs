// Gera public/og.jpg e public/og-en.jpg (1200x630): a própria abertura do site, sem menu nem botões.
//   npm run build && npx astro preview --port 4322   (em outro terminal)
//   node tools/capture/og.mjs [http://localhost:4322]
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const exe =
  process.env.CHROME_PATH ||
  '/Users/lucas/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const base = process.argv[2] ?? 'http://localhost:4322';
const pub = fileURLToPath(new URL('../../public/', import.meta.url));

const browser = await chromium.launch({ executablePath: exe, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
for (const [file, path] of [['og.jpg', '/'], ['og-en.jpg', '/en/']]) {
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content: `.top__nav, .intro__meta, .intro__status, .intro__sub { display: none !important; }
      .top { position: absolute !important; inset: 0 0 auto; height: 88px !important; background: none !important; backdrop-filter: none !important; }
      .top__name { font-size: 24px !important; }
      .intro { min-height: 630px !important; --pad: 56px; } .top { --pad: 56px; }
      .intro__text { font-size: 56px !important; }`,
  });
  await page.waitForTimeout(800);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).resize(1200).jpeg({ quality: 88, progressive: true, mozjpeg: true }).toFile(pub + file);
  console.log('public/' + file);
}
await browser.close();
