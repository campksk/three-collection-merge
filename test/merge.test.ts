import { describe, expect, it } from 'vitest';
import { merge } from '../src/merge';

describe('merge', () => {
  it('merges three non-empty collections in ascending order', () => {
    expect(merge([1, 4, 7], [2, 5, 8], [9, 6, 3])).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
  });

  it('handles duplicate values across collections', () => {
    expect(merge([1, 2, 2], [2, 3], [4, 2, 1])).toEqual([
      1, 1, 2, 2, 2, 2, 3, 4,
    ]);
  });

  it('handles empty collections', () => {
    expect(merge([], [1, 3], [4, 2])).toEqual([1, 2, 3, 4]);
    expect(merge([], [], [])).toEqual([]);
  });

  it('handles one collection at a time', () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
    expect(merge([], [1, 2, 3], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [3, 2, 1])).toEqual([1, 2, 3]);
  });

  it('does not mutate the input collections', () => {
    const first = [1, 4];
    const second = [2, 5];
    const third = [6, 3];

    merge(first, second, third);

    expect(first).toEqual([1, 4]);
    expect(second).toEqual([2, 5]);
    expect(third).toEqual([6, 3]);
  });

  it('handles negative and repeated values', () => {
    expect(merge([-5, -1, 3], [-4, 0, 3], [5, 2, -2])).toEqual([
      -5, -4, -2, -1, 0, 2, 3, 3, 5,
    ]);
  });
});
