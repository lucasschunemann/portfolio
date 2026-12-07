import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

// Uso:
//   node tools/capture/sheet.mjs                 -> uma folha por pasta em tools/capture/out/ (sheet-<slug>.jpg aqui)
//   node tools/capture/sheet.mjs <pasta> [...]   -> uma folha por pasta, salva ao lado dela (<pai>/sheet-<pasta>.jpg)
const args = process.argv.slice(2);
const jobs = args.length
  ? args.map((dir) => {
      const abs = path.resolve(dir);
      return { dir: abs, out: path.join(path.dirname(abs), `sheet-${path.basename(abs)}.jpg`), label: abs };
    })
  : (() => {
      const base = new URL('./out/', import.meta.url).pathname;
      return fs.readdirSync(base).map((slug) => ({
        dir: base + slug,
        out: new URL(`./sheet-${slug}.jpg`, import.meta.url).pathname,
        label: slug,
      }));
    })();

for (const job of jobs) {
  const files = fs.readdirSync(job.dir).filter((f) => f.endsWith('.png')).sort();
  const tiles = [];
  for (const f of files) {
    const src = path.join(job.dir, f);
    const { width } = await sharp(src).metadata();
    // estreita: prefixo m- (capturas de celular) ou PNG com menos de 1000 px (celular, gaveta, modal)
    const narrow = f.startsWith('m-') || width < 1000;
    const w = narrow ? 180 : 400;
    const buf = await sharp(src).resize({ width: w }).png().toBuffer();
    const meta = await sharp(buf).metadata();
    const size = narrow ? 10 : 13;
    const label = Buffer.from(`<svg width="${w}" height="22"><rect width="100%" height="100%" fill="#000"/><text x="6" y="16" font-family="Menlo" font-size="${size}" fill="#fff">${f}</text></svg>`);
    tiles.push({ buf, w, h: meta.height, label });
  }
  // empacota em linhas de até 1240 px
  let x = 0, y = 0, rowH = 0; const comps = []; const W = 1240;
  for (const t of tiles) {
    if (x + t.w > W) { x = 0; y += rowH + 30; rowH = 0; }
    comps.push({ input: t.label, left: x, top: y }, { input: t.buf, left: x, top: y + 22 });
    x += t.w + 10; rowH = Math.max(rowH, t.h + 22);
  }
  const H = y + rowH + 10;
  await sharp({ create: { width: W, height: H, channels: 3, background: '#777' } }).composite(comps).jpeg({ quality: 80 }).toFile(job.out);
  console.log(job.label, files.length, H, '->', job.out);
}
