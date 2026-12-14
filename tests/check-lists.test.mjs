import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listProblems, MAX_LINES } from '../scripts/check-lists.mjs';
import { pathProblems } from '../scripts/check-changed-paths.mjs';

const ok = 'https://learn.microsoft.com/graph/paging\nhttps://learn.microsoft.com/intune/a-b_c.d%20e\n';

test('a plain list passes', () => {
  assert.deepEqual(listProblems('a-b.txt', ok), []);
  assert.deepEqual(listProblems('a.txt', 'https://learn.microsoft.com/a'), []);
});

test('other hosts, schemes and tricks are refused', () => {
  for (const bad of [
    'http://learn.microsoft.com/a', 'https://learn.microsoft.com.evil.example/a', 'https://learn.microsoft.com@evil.example/a',
    'https://evil.example/a', 'https://learn.microsoft.com:444/a', 'https://learn.microsoft.com/', 'https://learn.microsoft.com',
    'https://learn.microsoft.com/a/../b', 'https://learn.microsoft.com/a/./b', 'https://learn.microsoft.com/%2e%2e/b', 'https://learn.microsoft.com/a%2Fb',
    'https://learn.microsoft.com/a b', 'https://learn.microsoft.com/a?x=1', 'https://learn.microsoft.com/a#x', ' https://learn.microsoft.com/a',
    '# comment', 'https://learn.microsoft.com/a\\b', 'HTTPS://learn.microsoft.com/a', 'https://LEARN.microsoft.com/a',
  ]) {
    assert.ok(listProblems('a.txt', bad + '\n').length > 0, bad);
  }
});

test('empty, repeated, blank-line, CR, NUL and oversize lists are refused', () => {
  assert.ok(listProblems('a.txt', '').length);
  assert.ok(listProblems('a.txt', '\n').length);
  assert.ok(listProblems('a.txt', ok + ok).length, 'repeat');
  assert.ok(listProblems('a.txt', 'https://learn.microsoft.com/a\n\nhttps://learn.microsoft.com/b\n').length, 'blank line');
  assert.ok(listProblems('a.txt', 'https://learn.microsoft.com/a\r\n').length);
  assert.ok(listProblems('a.txt', 'https://learn.microsoft.com/a\0\n').length);
  const big = Array.from({ length: MAX_LINES + 1 }, (_, i) => `https://learn.microsoft.com/p${i}`).join('\n');
  assert.ok(listProblems('a.txt', big).length);
});

test('changed paths: only plain files directly in _lists/ pass', () => {
  assert.deepEqual(pathProblems(['_lists/a.txt', '_lists/b-2.txt']), []);
  for (const bad of [[], ['README.md'], ['_state/checked.json'], ['windows/a.md'], ['_lists/sub/a.txt'], ['_lists/a.md'], ['_lists/a.txt', 'NOTICE'], ['.github/workflows/ci.yml'], ['scripts/check-lists.mjs'], ['_lists/../x.txt'], ['_lists/a b.txt']]) {
    assert.ok(pathProblems(bad).length, JSON.stringify(bad));
  }
});

test('odd file names are refused', () => {
  for (const n of ['a.md', 'a b.txt', '.txt', 'a/b.txt', 'a.txt.sh']) assert.ok(listProblems(n, ok).length, n);
});
