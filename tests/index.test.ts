import { rpn } from 'rpn';
import { describe, expect, it } from 'vitest';

describe('rpn', () => {
  it('should be a function', () => {
    expect(rpn).toBeTypeOf('function');
  });

  it.each([
    ['0', 0],
    ['3 4 +', 7],
    ['3.5 4.5 +', 8],
    ['3 4 - 5 +', 4],
    ['4 5 + 6 *', 54],
    ['6 4 5 + *', 54],
    ['2 2 3 3 / * /', 1],
    ['5 1 2 + 4 * + 3 -', 14],
  ])('should evaluate %s', (expression, expected) => {
    expect(rpn(expression)).toBe(expected);
  });

  it('should return zero for empty expression', () => {
    expect(rpn('')).toBe(0);
  });

  it('should throw on insufficient values', () => {
    expect(() => rpn('3 +')).toThrow('Insufficient');
  });

  it('should throw on too many values', () => {
    expect(() => rpn('1 2 + 3')).toThrow('too many');
  });
});
