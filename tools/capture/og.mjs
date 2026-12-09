// Gera public/og.jpg e public/og-en.jpg (1200x630): o nome e a frase da abertura sobre a rua de Kyoto, como na home.
// Não precisa do dev server. Foto de src/assets/fotos (gerada por tools/fotos.mjs); fontes do node_modules.
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { readFileSync } from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// fontes e foto embutidas: a página em branco do setContent não carrega file://
const font = (p) => 'data:font/woff2;base64,' + readFileSync(path.join(root, 'node_modules', p)).toString('base64');
const exe =
  process.env.CHROME_PATH ||
  '/Users/lucas/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';

const W = 1200;
const H = 630;
const perola = '#EEEAE2';
const grafite = '#141412';
const photo =
  'data:image/jpeg;base64,' +
  (await sharp(path.join(root, 'src/assets/fotos/kyoto-rua.jpg')).resize({ width: W }).modulate({ brightness: 0.8 }).jpeg({ quality: 82 }).toBuffer()).toString('base64');

const copy = {
  'og.jpg': ['Product designer em Blumenau', 'Desenho produtos digitais e sites que as pessoas entendem de primeira.'],
  'og-en.jpg': ['Product designer in Blumenau, Brazil', 'I design digital products and websites that people understand the first time.'],
};

const html = (role, line) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: 'Jakarta'; src: url(${font('@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2')}) format('woff2'); font-weight: 200 800; }
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; background: ${grafite} url(${photo}) 50% 30% / cover; color: ${perola}; font-family: 'Jakarta', sans-serif; position: relative; overflow: hidden; }
.name { position: absolute; left: 56px; top: 54px; font: 500 22px/1 'Jakarta'; letter-spacing: -0.01em; }
.role { position: absolute; right: 56px; top: 55px; font: 400 20px/1 'Jakarta'; }
h1 { position: absolute; left: 56px; top: 132px; width: 640px; font-weight: 400; font-size: 54px; line-height: 1.04; letter-spacing: -0.04em; }
</style></head><body>
<div class="name">Lucas Schünemann</div>
<div class="role">${role}</div>
<h1>${line}</h1>
</body></html>`;

const browser = await chromium.launch({ executablePath: exe, headless: true });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
for (const [file, [role, line]] of Object.entries(copy)) {
  await page.setContent(html(role, line), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 88, progressive: true, mozjpeg: true }).toFile(path.join(root, 'public', file));
  console.log('public/' + file);
}
await browser.close();
