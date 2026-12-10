import {describe, expect, test} from 'vitest';

import {add} from '../src/math';

/**
 * @file Tests for the 'math.js' file.
 */

describe('math', () => {

  describe('Add int', () => {

    /**
     * Tests for {@link add}.
     */
    test('small numbers - #JQ2MD-001 Add two numbers', () => {
      // purposely fail
      expect(add(1, 1)).toEqual(2);
    });

    /**
     * Tests for {@link add}.
     */
    test('big numbers - #JQ2MD-001 Add two numbers', () => {
      // purposely fail
      expect(add(1000000000000, 1)).toEqual(1000000000001);
    });

    /**
     * Tests for add.
     */
    test('zero - #JQ2MD-001 Add two numbers', () => {
      expect(add(0, 0)).toEqual(0);
    });

    /**
     * Tests for add.
     */
    test('negative - #JQ2MD-001 Add two numbers', () => {
      expect(add(-1, -1)).toEqual(-2);
    });

  });

  /**
   * Tests for add.
   */
  test('Add float numbers - #JQ2MD-001 Add two numbers', () => {
    expect(add(1.1, 1.1)).toEqual(2.3);
  });

  /**
   * Tests for add 2: no requirement ref
   */
  test('Add two numbers0', () => {
    expect(add(1, 1)).toEqual(2);
  });

  /**
   * Tests for add 2: bad requirement ref
   */
  test('Add two numbers1 - #JQ2MD-002 Add two numbers', () => {
    expect(add(1, 1)).toEqual(2);
  });

});
