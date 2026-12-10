import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDuration } from '../src/duration.js';

test('hours and minutes', () => {
  assert.equal(parseDuration('1h30m'), 5_400_000);
});

test('seconds', () => {
  assert.equal(parseDuration('45s'), 45_000);
});

test('days', () => {
  assert.equal(parseDuration('2d'), 172_800_000);
  assert.equal(parseDuration('1d2h'), 93_600_000);
});

test('rejects text without a unit', () => {
  assert.throws(() => parseDuration('soon'));
});
