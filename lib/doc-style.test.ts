import assert from 'node:assert/strict';
import { test } from 'node:test';

import { FOLDER_COLOR_COUNT, fileKind, folderColorIndex, matchesQuery } from './doc-style.ts';

test('file kinds follow the extension, in any case', () => {
  assert.equal(fileKind('Lecture 1.PDF'), 'pdf');
  assert.equal(fileKind('notes.docx'), 'word');
  assert.equal(fileKind('deck.pptx'), 'slides');
  assert.equal(fileKind('data.csv'), 'sheet');
  assert.equal(fileKind('readme.md'), 'text');
  assert.equal(fileKind('no-extension'), 'text');
});

test('a course and its subfolders share one stable color', () => {
  const a = folderColorIndex('Statistics');
  assert.equal(folderColorIndex('Statistics/Week 1'), a);
  assert.equal(folderColorIndex('Statistics'), a);
  assert.ok(a >= 0 && a < FOLDER_COLOR_COUNT);
});

test('search ignores case and needs every word to match', () => {
  assert.equal(matchesQuery('Stats/10_Logistic_2026.pdf', 'logistic'), true);
  assert.equal(matchesQuery('Stats/10_Logistic_2026.pdf', 'STATS pdf'), true);
  assert.equal(matchesQuery('Stats/10_Logistic_2026.pdf', 'logistic regression'), false);
  assert.equal(matchesQuery('anything.pdf', '   '), true);
});
