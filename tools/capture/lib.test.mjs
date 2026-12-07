import test from 'node:test';
import assert from 'node:assert/strict';
import { W, H, MARGIN, fit, sequenceLayout, detailLayout, ease, timeline } from './lib.mjs';

const dentro = (i) => {
  assert.ok(i.x >= MARGIN && i.x + i.w <= W - MARGIN, `x fora da margem: ${JSON.stringify(i)}`);
  assert.ok(i.y >= MARGIN && i.y + i.h <= H - MARGIN, `y fora da margem: ${JSON.stringify(i)}`);
};

test('sequenceLayout: três desktops cabem com margem, em degrau, na ordem', () => {
  const it = sequenceLayout([{ w: 1600, h: 900 }, { w: 1600, h: 900 }, { w: 920, h: 900 }]);
  for (const i of it) dentro(i);
  assert.ok(it[0].x < it[1].x && it[1].x < it[2].x);
  assert.ok(it[0].y < it[1].y && it[1].y < it[2].y);
});

test('sequenceLayout: quatro celulares 390×844 cabem', () => {
  const it = sequenceLayout(Array.from({ length: 4 }, () => ({ w: 390, h: 844 })));
  for (const i of it) dentro(i);
  assert.ok(it[0].x < it[3].x && it[0].y < it[3].y);
});

test('detailLayout: recorte de tela alta fica dentro da margem e mantém a proporção', () => {
  const d = detailLayout({ w: 3200, h: 7736 }, { x: 0, y: 0, w: 3200, h: 1800 });
  dentro(d);
  assert.equal(Math.round((d.w / d.h) * 100), Math.round((3200 / 1800) * 100));
  assert.deepEqual(d.extract, { left: 0, top: 0, width: 3200, height: 1800 });
});

test('fit: marca upscaled acima de 2×', () => {
  assert.equal(fit(400, 225, 1840, 1160).upscaled, true);
  assert.equal(fit(3200, 1800, 1840, 1160).upscaled, false);
});

test('ease: começa em 0, termina em 1, passa por 0,5 no meio', () => {
  assert.equal(ease(0), 0);
  assert.equal(ease(1), 1);
  assert.equal(ease(0.5), 0.5);
});

test('timeline: diz o trecho e o progresso dentro dele', () => {
  assert.deepEqual(timeline(0, [1, 1]), [0, 0]);
  assert.deepEqual(timeline(0.75, [1, 1]), [1, 0.5]);
  assert.deepEqual(timeline(1, [1, 3]), [1, 1]);
});
