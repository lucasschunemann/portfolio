// Capturas do yī que a rolagem comum não pega: seções alinhadas, versão em chinês, celular e o vídeo da infusão.
//   node capture.mjs yi https://yi-site-theta.vercel.app   (a abertura, d-00)
//   node yi.mjs                                            (o resto; "node yi.mjs foto" pula o vídeo)
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const exe =
  process.env.CHROME_PATH ||
  '/Users/lucas/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const URL_ = 'https://yi-site-theta.vercel.app/';
const out = new URL('./out/yi/', import.meta.url).pathname;
const work = new URL('../../src/assets/work/yi/', import.meta.url).pathname;
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(work, { recursive: true });

const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--hide-scrollbars'] });

async function open(opts, lang = 'en') {
  const page = await browser.newPage(opts);
  await page.goto(`${URL_}?lang=${lang}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 450) {
    await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(150);
  }
  return page;
}
/** rola até o topo do seletor, com uma folga em px */
async function go(page, sel, pad = 0) {
  await page.evaluate(([s, p]) => scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY - p), [sel, pad]);
  await page.waitForTimeout(1600);
}

const D = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
const M = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };

for (const lang of ['en', 'zh']) {
  const page = await open(D, lang);
  await go(page, '#teas', -40);
  await page.screenshot({ path: `${out}x-cartoes-${lang}.png` });
  await go(page, '.shelf__row', 0);
  await page.locator('.shelf__row').screenshot({ path: `${out}x-prateleira-${lang}.png` });
  await page.close();
}
{
  const page = await open(M);
  await go(page, '#steep');
  await page.screenshot({ path: `${out}x-m-infusao.png` });
  await page.locator('.steep__hold').dispatchEvent('pointerdown');
  await page.waitForTimeout(9600);
  await page.evaluate(() => dispatchEvent(new PointerEvent('pointerup')));
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}x-m-xicara.png` });
  await go(page, '.shelf__row');
  await page.screenshot({ path: `${out}x-m-prateleira.png` });
  await page.close();
}

if (process.argv[2] !== 'foto') {
  // a infusão em tempo real: gravação da tela em 1:1 (1472x920) e montagem no passe-partout, a 30 quadros por segundo
  const W = 1920, H = 1200, PW = 1472, PH = 920, R = 14, fps = 30;
  const PX = (W - PW) / 2, PY = (H - PH) / 2 - 8;
  const page = await open({ viewport: { width: PW, height: PH }, deviceScaleFactor: 1 });
  await go(page, '#steep');
  const cdp = await page.context().newCDPSession(page);
  const shots = [];
  cdp.on('Page.screencastFrame', (f) => {
    shots.push({ t: f.metadata.timestamp, data: Buffer.from(f.data, 'base64') });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await page.mouse.move(700, 330);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, everyNthFrame: 1 });
  const t0 = Date.now() / 1000;
  await page.waitForTimeout(900);
  await page.mouse.down();
  await page.waitForTimeout(10100);
  await page.mouse.up();
  await page.waitForTimeout(2600);
  const t1 = Date.now() / 1000;
  await cdp.send('Page.stopScreencast');
  await page.close();
  console.log('quadros gravados', shots.length);

  const pad = 85;
  const svg = (w, h, inner) => Buffer.from(`<svg width="${w}" height="${h}">${inner}</svg>`);
  const shadow = await sharp(svg(PW + pad * 2, PH + pad * 2, `<rect x="${pad}" y="${pad}" width="${PW}" height="${PH}" rx="${R}" fill="rgba(0,0,0,0.18)"/>`)).blur(34).png().toBuffer();
  const base = await sharp({ create: { width: W, height: H, channels: 3, background: '#e2e3dc' } })
    .composite([{ input: shadow, left: PX - pad, top: PY - pad + 22 }]).png().toBuffer();
  const mask = svg(PW, PH, `<rect width="${PW}" height="${PH}" rx="${R}"/>`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'video-yi-'));
  const n = Math.floor((t1 - t0) * fps);
  let k = 0, last = -1, buf;
  for (let i = 0; i < n; i++) {
    while (k + 1 < shots.length && shots[k + 1].t <= t0 + i / fps) k++;
    if (k !== last) {
      const screen = await sharp(shots[k].data).resize(PW, PH, { fit: 'fill' }).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
      buf = await sharp(base).composite([{ input: screen, left: PX, top: PY }]).png({ compressionLevel: 1 }).toBuffer();
      last = k;
    }
    fs.writeFileSync(path.join(tmp, `f-${String(i).padStart(4, '0')}.png`), buf);
  }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(tmp, 'f-%04d.png'),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', work + '03-infusao.mp4']);
  // pôster no meio da infusão: parado, o primeiro quadro é quase vazio
  const poster = path.join(tmp, `f-${String(Math.round(fps * 7.5)).padStart(4, '0')}.png`);
  await sharp(poster).jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(work + '03-infusao.jpg');
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('vídeo', (fs.statSync(work + '03-infusao.mp4').size / 1e6).toFixed(2), 'MB');
}
await browser.close();
