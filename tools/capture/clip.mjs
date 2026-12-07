// Clipes curtos das telas do Figma (PNGs em 2x de material/<slug>/figma/), no mesmo passe-partout das pranchas.
// Monta cada quadro com sharp e manda para o ffmpeg pelo stdin. Grava src/assets/work/<slug>/<nome>.mp4 e,
// com o mesmo nome, o primeiro quadro em .jpg (pôster).
//
//   node tools/capture/clip.mjs [slug]
//
// Três movimentos:
//   scroll: uma tela comprida desce dentro da janela de desktop (parada, desce, parada); o menu lateral e o
//           de cima ficam parados, como no produto
//   drawer: uma gaveta entra pela direita sobre a tela, fica e sai
//   steps:  telas trocam com um corte em cruz
import fs from 'node:fs';
import sharp from 'sharp';
import { spawn } from 'node:child_process';
import { W, H, JPEG, ease, timeline } from './lib.mjs';

const ROOT = '/Users/lucas/Developer/portfolio/';
const src = (slug, f) => ROOT + 'material/' + slug + '/figma/' + f;
const out = (slug, f) => ROOT + 'src/assets/work/' + slug + '/' + f;
const tint = { acompanha: '#dfe8e3', acerta: '#dfe3ea' };
const FPS = 30;
const OW = 1920, OH = 1200; // saída: 0,8 da prancha

// a janela de desktop fica onde o desk() de lib.mjs põe uma tela de 3200×1800: 1840 de largura, centrada
const SW = 3200; // largura da fonte (2x)
const VW = 1840, VH = Math.round((VW / SW) * 1800);
const VX = Math.round((W - VW) / 2), VY = Math.round((H - VH) / 2 - 8);
const R = 18;
const SRC_VH = 1800; // altura visível da fonte dentro da janela

/** fundo com a sombra e o contorno da janela, feito uma vez só */
async function base(bg) {
  const blur = 34, pad = blur * 3;
  const sh = await sharp(
    Buffer.from(`<svg width="${VW + pad * 2}" height="${VH + pad * 2}"><rect x="${pad}" y="${pad}" width="${VW}" height="${VH}" rx="${R}" fill="rgba(0,0,0,0.16)"/></svg>`),
  ).blur(blur).png().toBuffer();
  return sharp({ create: { width: W, height: H, channels: 3, background: bg } })
    .composite([{ input: sh, left: VX - pad, top: VY - pad + 22 }])
    .png()
    .toBuffer();
}
const mask = Buffer.from(`<svg width="${VW}" height="${VH}"><rect width="${VW}" height="${VH}" rx="${R}" ry="${R}"/></svg>`);
const line = Buffer.from(
  `<svg width="${VW}" height="${VH}"><rect x="0.5" y="0.5" width="${VW - 1}" height="${VH - 1}" rx="${R}" fill="none" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/></svg>`,
);

/** a tela (3200×1800, já montada) dentro da janela, sobre o fundo; devolve PNG em OW×OH */
async function frame(bgBuf, screen) {
  const win = await sharp(screen).resize(VW, VH).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  const full = await sharp(bgBuf)
    .composite([
      { input: win, left: VX, top: VY },
      { input: line, left: VX, top: VY },
    ])
    .png()
    .toBuffer();
  return sharp(full).resize(OW, OH).png({ compressionLevel: 1 }).toBuffer();
}

/** grava os quadros (função de i) num mp4 e o primeiro num jpg */
async function record(file, n, make) {
  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', process.env.CRF ?? '26', '-preset', 'slow', '-movflags', '+faststart',
    file + '.mp4',
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, no) => ff.on('close', (c) => (c ? no(new Error('ffmpeg ' + c)) : ok())));
  for (let i = 0; i < n; i++) {
    const png = await make(i);
    if (i === 0) await sharp(png).resize(W, H).jpeg(JPEG).toFile(file + '.jpg');
    if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await done;
  console.log(file.replace(ROOT, ''), (fs.statSync(file + '.mp4').size / 1024).toFixed(0) + ' KB');
}

/** a dobra de cima de uma tela (3200 × 1800), sobre branco */
const fold = (f, top = 0) => sharp(f).extract({ left: 0, top, width: SW, height: SRC_VH }).flatten({ background: '#ffffff' }).png().toBuffer();

/** parada 1 s, desce até `to` (px da fonte) em `secs`, parada 1 s.
 *  `fixed`: largura do menu lateral e altura do menu de cima (px da fonte), que não rolam */
async function scroll(slug, file, name, { to, secs = 6, fixed = { left: 0, top: 0 } } = {}) {
  const bg = await base(tint[slug]);
  const img = await sharp(file).flatten({ background: '#ffffff' }).png().toBuffer();
  const { height } = await sharp(img).metadata();
  const end = Math.min(to ?? Infinity, height - SRC_VH);
  const pins = [];
  if (fixed.top) pins.push({ input: await sharp(img).extract({ left: 0, top: 0, width: SW, height: fixed.top }).png().toBuffer(), left: 0, top: 0 });
  if (fixed.left) pins.push({ input: await sharp(img).extract({ left: 0, top: 0, width: fixed.left, height: SRC_VH }).png().toBuffer(), left: 0, top: 0 });
  const segs = [1, secs, 1];
  const n = Math.round(segs.reduce((a, b) => a + b) * FPS);
  await record(out(slug, name), n, async (i) => {
    const [k, p] = timeline(i / (n - 1), segs);
    const y = Math.round(k === 0 ? 0 : k === 1 ? ease(p) * end : end);
    const screen = await sharp(img).extract({ left: 0, top: y, width: SW, height: SRC_VH }).composite(pins).png().toBuffer();
    return frame(bg, screen);
  });
}

/** a gaveta (painel 2x, altura 1800) entra pela direita sobre a tela, com o fundo escurecendo */
async function drawer(slug, screen, panel, name) {
  const bg = await base(tint[slug]);
  const under = await fold(screen);
  const pan = await sharp(panel).png().toBuffer();
  const { width: PW } = await sharp(pan).metadata();
  const segs = [0.8, 0.6, 2.2, 0.5, 0.9];
  const n = Math.round(segs.reduce((a, b) => a + b) * FPS);
  await record(out(slug, name), n, async (i) => {
    const [k, p] = timeline(i / (n - 1), segs);
    const open = k === 0 ? 0 : k === 1 ? ease(p) : k === 2 ? 1 : k === 3 ? 1 - ease(p) : 0;
    if (open <= 0) return frame(bg, under);
    const scrim = Buffer.from(`<svg width="${SW}" height="${SRC_VH}"><rect width="100%" height="100%" fill="rgba(15,20,35,${(0.32 * open).toFixed(3)})"/></svg>`);
    const x = Math.round(SW - PW * open);
    const screenPng = await sharp(under)
      .composite([
        { input: scrim, left: 0, top: 0 },
        { input: pan, left: x, top: 0 },
      ])
      .png()
      .toBuffer();
    return frame(bg, screenPng);
  });
}

/** telas em sequência, 1,8 s cada, corte em cruz de 0,4 s, e volta à primeira para o loop fechar */
async function steps(slug, files, name) {
  const bg = await base(tint[slug]);
  const screens = await Promise.all(files.map((f) => fold(f)));
  const hold = 1.8, fade = 0.4;
  const segs = screens.flatMap(() => [hold, fade]);
  const n = Math.round(segs.reduce((a, b) => a + b) * FPS);
  await record(out(slug, name), n, async (i) => {
    const [k, p] = timeline(i / (n - 1), segs);
    const a = Math.floor(k / 2);
    if (k % 2 === 0) return frame(bg, screens[a]);
    const b = (a + 1) % screens.length;
    const top = await sharp(screens[b]).ensureAlpha(ease(p)).png().toBuffer();
    return frame(bg, await sharp(screens[a]).composite([{ input: top }]).png().toBuffer());
  });
}

const jobs = {
  async acerta() {
    const a = (f) => src('acerta', f);
    // decisão 1: o recorte desce um nível por vez, de Brasil até a classificação
    await steps(
      'acerta',
      ['01-inicio', '02-estado', '03-estado-categoria', '04-classificacao'].map((f) => a(`analise-fluxo-inicial-${f}.png`)),
      'v-recorte',
    );
    // decisão 3: a gaveta de filtro de marca entra sobre a análise
    await drawer('acerta', a('analise-fluxo-inicial-04-classificacao.png'), a('analise-filtro-marca.png'), 'v-filtro');
    // capa: a análise de uma classificação, de cima a baixo
    await scroll('acerta', a('analise-fluxo-inicial-04-classificacao.png'), 'v-analise', { secs: 7, fixed: { left: 128, top: 128 } });
  },
  async acompanha() {
    // decisão 2: a tela de minha loja desce até o simulador e para nele
    await scroll('acompanha', src('acompanha', '05-1-05-minha-loja-05-mensal.png'), 'v-simulador', { to: 1250, secs: 3.5, fixed: { left: 128, top: 98 } });
  },
};

const only = process.argv.slice(2);
for (const [slug, job] of Object.entries(jobs)) if (!only.length || only.includes(slug)) await job();
