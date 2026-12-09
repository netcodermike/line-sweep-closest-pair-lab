import assert from 'node:assert/strict';
import test from 'node:test';
import { exhaustive, sweepPoints } from './app.mjs';

test('supports ties, duplicates, empty clouds, and singleton clouds', () => {
  for (const points of [[], [[2, 3]], [[1, 1], [1, 1], [2, 3]], [[4, 4], [4, 6], [6, 4], [6, 6]]]) {
    assert.equal(sweepPoints(points).snapshots.at(-1).best, exhaustive(points).best);
  }
  assert.equal(sweepPoints([[1, 1], [1, 1]]).snapshots.at(-1).best, 0);
});

test('matches the exhaustive result on deterministic point clouds', () => {
  for (let seed = 1; seed <= 30; seed++) {
    let value = seed;
    const coordinate = max => {
      value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
      return value / 4294967296 * max;
    };
    const points = Array.from({ length: 22 }, () => [coordinate(20), coordinate(12)]);
    const final = sweepPoints(points).snapshots.at(-1);
    const baseline = exhaustive(points);
    assert.equal(final.best, baseline.best);
    assert.ok(final.comparisons < baseline.comparisons);
  }
});

test('rejects invalid points', () => {
  assert.throws(() => sweepPoints([[21, 3]]), RangeError);
  assert.throws(() => sweepPoints([null]), RangeError);
  assert.throws(() => sweepPoints(Array(1)), RangeError);
});

test('tracks all exact ties and drops pairs when the best distance improves', () => {
  const square = [[0, 0], [0, 2], [2, 0], [2, 2]];
  assert.equal(sweepPoints(square).snapshots.at(-1).pairs.length, 4);
  const final = sweepPoints([...square, [3, 2]]).snapshots.at(-1);
  assert.equal(final.best, 1);
  assert.equal(final.pairs.length, 1);
});
