import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampPercentage,
  computeSlideProgress,
  wrapSlideIndex,
} from './gallery';

test('clampPercentage bounds before-after split between 0 and 100', () => {
  assert.equal(clampPercentage(-12), 0);
  assert.equal(clampPercentage(135), 100);
  assert.equal(clampPercentage(48.6), 49);
  assert.equal(clampPercentage(Number.NaN), 50);
});

test('wrapSlideIndex cycles smoothly across gallery bounds', () => {
  assert.equal(wrapSlideIndex(0, 4), 0);
  assert.equal(wrapSlideIndex(4, 4), 0);
  assert.equal(wrapSlideIndex(-1, 4), 3);
  assert.equal(wrapSlideIndex(2, 4), 2);
});

test('computeSlideProgress reflects 1-based gallery completion percentage', () => {
  assert.equal(computeSlideProgress(0, 4), 25);
  assert.equal(computeSlideProgress(1, 4), 50);
  assert.equal(computeSlideProgress(3, 4), 100);
});
