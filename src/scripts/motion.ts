// Contas de movimento, sem DOM: os componentes só desenham. Testadas em motion.test.ts.

/** peso de um ponto a (dx, dy) do cursor: 1 em cima dele, some perto de 1,6 raio */
export function influence(dx: number, dy: number, r: number): number {
  const s = r / 1.6;
  return Math.exp(-(dx * dx + dy * dy) / (2 * s * s * 0.5));
}

/** um passo de mola: puxa x para a meta, a velocidade perde força a cada passo */
export function spring(x: number, v: number, goal: number, k: number, damp: number): [number, number] {
  const nv = (v + (goal - x) * k) * damp;
  return [x + nv, nv];
}

/** velocidade do cursor (px/ms) vira um multiplicador de 1 a 1,8 */
export function speedBoost(speed: number): number {
  return 1 + 0.8 * (1 - Math.exp(-Math.max(0, speed) * 1.5));
}

/** cursor (x, y) dentro de um quadro w×h vira deslocamento em px, de -max a max em cada eixo */
export function tilt(x: number, y: number, w: number, h: number, max: number): [number, number] {
  const c = (v: number) => Math.min(1, Math.max(-1, v)) * max;
  return [c((x / w) * 2 - 1) + 0, c((y / h) * 2 - 1) + 0];
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** quantos px do topo da tela ficam com a foto nítida: até a borda da folha de vidro, entre 0 e vh */
export function glassClip(sheetTop: number, vh: number): number {
  return clamp(sheetTop, 0, vh) + 0;
}

/** opacidade da tinta grafite do vidro: 0,72 no começo da folha, 0,9 no fim, para a foto recuar */
export function sheetTint(progress: number): number {
  const t = clamp(progress, 0, 1);
  return 0.72 * (1 - t) + 0.9 * t;
}

/** índice do centro mais perto de mid; -1 só com a lista vazia */
export function nearest(centers: number[], mid: number): number {
  let best = -1;
  centers.forEach((c, i) => {
    if (best < 0 || Math.abs(c - mid) < Math.abs(centers[best] - mid)) best = i;
  });
  return best;
}
