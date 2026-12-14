// Reads the changed file names of a pull request from stdin (one per line) and fails unless every one is a plain
// capture list directly in _lists/. Page files and _state/ are written only by the Refresh workflow, never by a PR,
// so a PR that touches them (or anything else) is not a routine list PR: CI goes red and the owner decides by hand.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

export function pathProblems(paths) {
  const out = [];
  if (paths.length === 0) out.push('the PR changes no files');
  for (const p of paths) {
    if (!/^_lists\/[A-Za-z0-9._-]+\.txt$/.test(p)) out.push(`${p}: only capture lists directly in _lists/ may change in a routine PR, the owner merges anything else by hand`);
  }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const paths = readFileSync(0, 'utf8').split('\n').filter(Boolean);
  const problems = pathProblems(paths);
  for (const p of problems) console.error(`FAIL ${p}`);
  console.log(`${paths.length} changed file(s), ${problems.length} problem(s)`);
  process.exit(problems.length ? 1 : 0);
}
