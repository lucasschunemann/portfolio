import { test } from 'node:test';
import assert from 'node:assert/strict';
import { influence, spring, speedBoost, tilt } from './motion.ts';

test('influence: 1 no centro, quase nada a 1,6 raio, cai com a distância', () => {
  assert.equal(influence(0, 0, 100), 1);
  assert.ok(influence(160, 0, 100) < 0.02);
  assert.ok(influence(50, 0, 100) > influence(80, 0, 100));
});

test('spring: chega na meta e passa um pouco dela no caminho', () => {
  let x = 0;
  let v = 0;
  let over = false;
  for (let i = 0; i < 200; i++) {
    [x, v] = spring(x, v, 1, 0.12, 0.78);
    if (x > 1) over = true;
  }
  assert.ok(Math.abs(x - 1) < 0.001);
  assert.ok(over);
});

test('speedBoost: 1 parado, cresce com a velocidade, no máximo 1,8', () => {
  assert.equal(speedBoost(0), 1);
  assert.ok(speedBoost(10) <= 1.8);
  assert.ok(speedBoost(0.5) > speedBoost(0.1));
});

test('tilt: zero no centro, limite nos cantos, preso fora do quadro', () => {
  assert.deepEqual(tilt(50, 50, 100, 100, 12), [0, 0]);
  assert.deepEqual(tilt(0, 0, 100, 100, 12), [-12, -12]);
  assert.deepEqual(tilt(100, 25, 100, 100, 12), [12, -6]);
  assert.equal(tilt(-50, 0, 100, 100, 12)[0], -12);
});
