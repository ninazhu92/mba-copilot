import assert from 'node:assert/strict';
import { test } from 'node:test';

import { normalizeMath } from './math.ts';

test('a bracketed formula on its own line becomes display math', () => {
  const input = '[ \\text{Odds} = \\frac{p}{1 - p} ]';
  assert.equal(normalizeMath(input), '$$\\text{Odds} = \\frac{p}{1 - p}$$');
});

test('\\[ ... \\] becomes display math and \\( ... \\) becomes inline math', () => {
  assert.match(normalizeMath('\\[x^2\\]'), /\$\$x\^2\$\$/);
  assert.equal(normalizeMath('so \\(p = 0.25\\) here'), 'so $p = 0.25$ here');
});

test('ordinary text and bracketed words are left alone', () => {
  const text = 'See [the lecture] and [ 1, 2, 3 ] for details.';
  assert.equal(normalizeMath(text), text);
});
