import { test } from 'vitest';
import assert from 'node:assert/strict';
import { releaseAt, readEntries, opacityAt, STOPS, DAY } from './wishlist-time.js';

test('launch stays fixed across New Year at 10 UTC', () => {
  const saved = Date.parse('2026-12-29T22:30Z');
  assert.equal(releaseAt(saved), Date.parse('2027-01-07T10:00Z'));
});
test('glass goes from full frost to clear through each anchor', () => {
  const layers = (days) => STOPS.map((_, i) => opacityAt(days, i));
  assert.deepEqual(layers(45), [1, 1, 1]);
  assert.deepEqual(layers(7), [1, 1, 0]);
  assert.deepEqual(layers(4), [1, 0.5, 0]);
  assert.deepEqual(layers(1), [1, 0, 0]);
  assert.deepEqual(layers(0), [0, 0, 0]);
  assert.deepEqual(layers(-1), [0, 0, 0]);
});
test('unknown, duplicate, future or malformed entries never create products', () => {
  const handles = new Set(['mug', 'satchel']);
  const entry = { handle: 'mug', saved: DAY, seen: DAY };
  const items = readEntries(
    [
      entry,
      null,
      { handle: '../bad', saved: DAY },
      { ...entry, seen: 3 * DAY },
      { handle: 'satchel', saved: 3 * DAY },
    ],
    handles,
    2 * DAY
  );
  assert.deepEqual([...items.values()], [entry]);
  assert.equal(readEntries({}, handles, DAY).size, 0);
});
