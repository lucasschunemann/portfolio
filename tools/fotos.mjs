// Fotos do redesign Foco: tratamento dos posts e versões já desfocadas para fundo.
// Uso: node tools/fotos.mjs <pasta com os originais>
// Saída: src/assets/fotos/
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const src = process.argv[2];
if (!src) {
  console.error('Uso: node tools/fotos.mjs <pasta com os originais>');
  process.exit(1);
}
const out = new URL('../src/assets/fotos/', import.meta.url).pathname;
await mkdir(out, { recursive: true });

/** tratamento dos posts: saturação 85%, brilho 94%, contraste +5%, vermelho +3%, azul −5% */
const grade = (img) =>
  img
    .modulate({ saturation: 0.85, brightness: 0.94 })
    .linear(1.05, -6)
    .recomb([
      [1.03, 0, 0],
      [0, 1, 0],
      [0, 0, 0.95],
    ]);

/** neon da torre (azul, magenta e vermelho) perde saturação, para não brigar com o âmbar */
async function calmNeon(buf) {
  const { data, info } = await sharp(buf).raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    if (!d) continue;
    const s = d / max;
    let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
    const neonHue = h >= 200 || h <= 10; // azul, magenta e vermelho; o âmbar (≈35°) e a pele ficam
    if (!neonHue || s < 0.45) continue;
    // aproxima o pixel do cinza da mesma luminância até sobrar 30% da saturação
    const y = 0.299 * r + 0.587 * g + 0.114 * b, k = 0.3;
    data[i] = Math.round((y + (r - y) * k) * 255);
    data[i + 1] = Math.round((y + (g - y) * k) * 255);
    data[i + 2] = Math.round((y + (b - y) * k) * 255);
  }
  return sharp(data, { raw: info });
}

const jpeg = { quality: 86, mozjpeg: true };

async function sharpVersion(name, { neon = false } = {}) {
  let img = grade(sharp(join(src, `${name}.jpg`)).rotate().resize({ width: 2400, height: 2400, fit: 'inside' }));
  if (neon) img = await calmNeon(await img.toBuffer());
  await img.jpeg(jpeg).toFile(join(out, `${name}.jpg`));
}

async function blurVersion(name) {
  await grade(sharp(join(src, `${name}.jpg`)).rotate().resize({ width: 1200, height: 1200, fit: 'inside' }))
    .modulate({ brightness: 0.75 })
    .blur(28)
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(join(out, `${name}-blur.jpg`));
}

await sharpVersion('kyoto-rua');
await blurVersion('kyoto-rua');
await blurVersion('xangai-rua');
await sharpVersion('xangai-rio', { neon: true });
await sharpVersion('kyoto-poste');
console.log('fotos em', out);
