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
