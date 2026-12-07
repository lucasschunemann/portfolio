import sharp from 'sharp';

export const W = 2400;
export const H = 1500;
/** margem mínima da prancha: nada passa daqui */
export const MARGIN = 120;
export const JPEG = { quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' };

const round = async (input, w, h, r) => {
  const img = await sharp(input).resize(w, h, { fit: 'fill' }).toBuffer();
  const mask = Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" ry="${r}"/></svg>`);
  return sharp(img).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
};
const shadow = async (w, h, r, blur, alpha) => {
  const pad = blur * 3;
  const svg = Buffer.from(
    `<svg width="${w + pad * 2}" height="${h + pad * 2}"><rect x="${pad}" y="${pad}" width="${w}" height="${h}" rx="${r}" fill="rgba(0,0,0,${alpha})"/></svg>`,
  );
  return { buf: await sharp(svg).blur(blur).png().toBuffer(), pad };
};
const hairline = (w, h, r, color) =>
  Buffer.from(`<svg width="${w}" height="${h}"><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="${r}" fill="none" stroke="${color}" stroke-width="1.5"/></svg>`);

export async function place(items, W, H, bg, file) {
  const comps = [];
  for (const it of items) {
    const sh = await shadow(it.w, it.h, it.r, it.blur ?? 34, it.alpha ?? 0.16);
    comps.push({ input: sh.buf, left: Math.round(it.x - sh.pad), top: Math.round(it.y - sh.pad + (it.drop ?? 22)) });
    comps.push({ input: await round(it.src, it.w, it.h, it.r), left: Math.round(it.x), top: Math.round(it.y) });
    comps.push({ input: hairline(it.w, it.h, it.r, it.line ?? 'rgba(0,0,0,0.07)'), left: Math.round(it.x), top: Math.round(it.y) });
  }
  await sharp({ create: { width: W, height: H, channels: 3, background: bg } })
    .composite(comps)
    .jpeg(JPEG)
    .toFile(file);
}

/** captura de desktop centrada num passe-partout 16:10; `k` amplia a prancha inteira (capa na largura toda da parede) */
export async function desk(src, bg, file, opts = {}) {
  const meta = await sharp(src).metadata();
  const k = opts.k ?? 1;
  const W = 2400 * k, H = 1500 * k;
  const maxW = (opts.maxW ?? 1840) * k;
  const scale = Math.min(maxW / meta.width, (1160 * k) / meta.height, opts.upscale ? 9 : 1);
  const w = Math.round(meta.width * scale), h = Math.round(meta.height * scale);
  await place(
    [{ src, w, h, x: (W - w) / 2, y: (H - h) / 2 - 8 * k, r: (opts.r ?? 18) * k, blur: 34 * k, drop: 22 * k, alpha: opts.alpha, line: opts.line }],
    W, H, bg, file,
  );
}

/** celulares lado a lado */
export async function phones(srcs, bg, file, opts = {}) {
  const W = opts.W ?? 2400, H = opts.H ?? 1500;
  const ph = opts.ph ?? 1230;
  const metas = await Promise.all(srcs.map((s) => sharp(s).metadata()));
  const ws = metas.map((m) => Math.round((m.width / m.height) * ph));
  const gap = opts.gap ?? 96;
  const total = ws.reduce((a, b) => a + b, 0) + gap * (srcs.length - 1);
  let x = (W - total) / 2;
  const items = srcs.map((src, i) => {
    const it = { src, w: ws[i], h: ph, x, y: (H - ph) / 2 - 8, r: opts.r ?? 52, alpha: 0.18 };
    x += ws[i] + gap;
    return it;
  });
  await place(items, W, H, bg, file);
}

/** duas capturas de desktop lado a lado (antes e depois) */
export async function pair(a, b, bg, file) {
  const W = 2400, H = 1500, gap = 80;
  const w = (W - 2 * 160 - gap) / 2;
  const [ma, mb] = await Promise.all([sharp(a).metadata(), sharp(b).metadata()]);
  const h = Math.round((ma.height / ma.width) * w);
  const y = (H - h) / 2 - 8;
  await place(
    [
      { src: a, w, h: Math.round((ma.height / ma.width) * w), x: 160, y, r: 14 },
      { src: b, w, h: Math.round((mb.height / mb.width) * w), x: 160 + w + gap, y, r: 14 },
    ],
    W,
    H,
    bg,
    file,
  );
}

/** tela cheia, sem passe-partout */
export async function raw(src, file, w = 2400) {
  await sharp(src).resize({ width: w }).jpeg(JPEG).toFile(file);
}


// Layouts puros (sem sharp nem disco), para testar rápido.

/** cabe (w, h) em (maxW, maxH) sem cortar; `upscaled` avisa quando a ampliação passa de 2× e a imagem vai ficar mole */
export function fit(w, h, maxW, maxH) {
  const scale = Math.min(maxW / w, maxH / h);
  return { scale, w: Math.round(w * scale), h: Math.round(h * scale), upscaled: scale > 2 };
}

/** telas da esquerda para a direita, cada uma `step` px abaixo da anterior, todas dentro da margem */
export function sequenceLayout(sizes, opts = {}) {
  const step = opts.step ?? 90;
  const gap = opts.gap ?? 48;
  const n = sizes.length;
  const areaW = W - 2 * MARGIN, areaH = H - 2 * MARGIN;
  const sumW = sizes.reduce((a, s) => a + s.w, 0);
  const maxH = Math.max(...sizes.map((s) => s.h));
  // uma escala só para todas, para manter a proporção entre elas
  const scale = Math.min((areaW - gap * (n - 1)) / sumW, (areaH - step * (n - 1)) / maxH);
  const items = sizes.map((s) => ({ w: Math.floor(s.w * scale), h: Math.floor(s.h * scale) }));
  const totalW = items.reduce((a, i) => a + i.w, 0) + gap * (n - 1);
  const totalH = Math.max(...items.map((i, k) => i.h + step * k));
  let x = Math.floor((W - totalW) / 2);
  const y0 = Math.floor((H - totalH) / 2);
  return items.map((i, k) => {
    const r = opts.r ?? (i.h > i.w * 1.5 ? 52 : 18);
    const out = { ...i, x, y: y0 + step * k, r };
    x += i.w + gap;
    return out;
  });
}

/** recorte ampliado e centrado dentro da margem */
export function detailLayout(src, crop) {
  const f = fit(crop.w, crop.h, W - 2 * MARGIN, H - 2 * MARGIN);
  const w = Math.min(Math.floor(crop.w * f.scale), W - 2 * MARGIN);
  const h = Math.min(Math.floor(crop.h * f.scale), H - 2 * MARGIN);
  return {
    extract: { left: crop.x, top: crop.y, width: crop.w, height: crop.h },
    w,
    h,
    x: Math.floor((W - w) / 2),
    y: Math.floor((H - h) / 2),
  };
}

const avisa = (file, upscaled) => {
  if (upscaled) console.warn(`aviso: ${file} amplia a captura mais de 2x, vai ficar sem nitidez`);
};

// Composições novas.

/** sequência de telas em degrau (fluxo de uso) */
export async function sequence(srcs, bg, file, opts = {}) {
  const metas = await Promise.all(srcs.map((s) => sharp(s).metadata()));
  const items = sequenceLayout(metas.map((m) => ({ w: m.width, h: m.height })), opts);
  items.forEach((it, i) => {
    it.src = srcs[i];
    avisa(file, it.w / metas[i].width > 2);
  });
  await place(items, W, H, bg, file);
}

/** recorte ampliado de uma região da captura */
export async function detail(src, crop, bg, file) {
  const meta = await sharp(src).metadata();
  const d = detailLayout({ w: meta.width, h: meta.height }, crop);
  avisa(file, d.w / crop.w > 2);
  const buf = await sharp(src).extract(d.extract).png().toBuffer();
  await place([{ src: buf, w: d.w, h: d.h, x: d.x, y: d.y, r: 18 }], W, H, bg, file);
}

/** v1 à esquerda com a anotação logo abaixo (mesma largura), versão final à direita */
export async function annotated(v1, note, final, bg, file) {
  const gap = 80, below = 40;
  const [m1, mn, mf] = await Promise.all([v1, note, final].map((s) => sharp(s).metadata()));
  const colW = (W - 2 * MARGIN - gap) / 2;
  const h1 = (m1.height / m1.width) * colW;
  const hn = (mn.height / mn.width) * colW;
  const hf = (mf.height / mf.width) * colW;
  const leftH = h1 + below + hn;
  // reduz as duas colunas juntas se a mais alta passar da margem
  const k = Math.min(1, (H - 2 * MARGIN) / Math.max(leftH, hf));
  const w = Math.floor(colW * k);
  const left = Math.floor((W - (2 * w + gap)) / 2);
  const hh1 = Math.floor((m1.height / m1.width) * w);
  const hhn = Math.floor((mn.height / mn.width) * w);
  const hhf = Math.floor((mf.height / mf.width) * w);
  const y1 = Math.floor((H - (hh1 + below + hhn)) / 2);
  avisa(file, w / Math.min(m1.width, mn.width, mf.width) > 2);
  await place(
    [
      { src: v1, w, h: hh1, x: left, y: y1, r: 14 },
      { src: note, w, h: hhn, x: left, y: y1 + hh1 + below, r: 14 },
      { src: final, w, h: hhf, x: left + w + gap, y: Math.floor((H - hhf) / 2), r: 14 },
    ],
    W,
    H,
    bg,
    file,
  );
}

/* ------------------------------------------------------------ tempo dos vídeos */

/** easeInOutCubic: sai devagar, acelera, chega devagar */
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** t de 0 a 1 numa sequência de trechos com durações relativas: qual trecho e quanto dele já passou */
export function timeline(t, segs) {
  const total = segs.reduce((a, b) => a + b, 0);
  let at = Math.min(1, Math.max(0, t)) * total;
  for (let i = 0; i < segs.length; i++) {
    if (at < segs[i] || i === segs.length - 1) return [i, Math.min(1, at / segs[i])];
    at -= segs[i];
  }
  return [segs.length - 1, 1];
}
