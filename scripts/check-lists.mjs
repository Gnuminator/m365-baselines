// Checks every capture list in _lists/. A list is one Learn page address per line, nothing else.
// Machine check for the merge bot (claude-workspace decision 0015, m365-baselines setup): a list PR is merged after review
// only if this passes. The fetcher also contacts learn.microsoft.com only, so this is a second wall, not the only one.
// Usage: node scripts/check-lists.mjs [folder]   (default _lists)
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const MAX_LINES = 1500;
const URL_RE = /^https:\/\/learn\.microsoft\.com\/[A-Za-z0-9\/._~%-]+$/;

export function listProblems(name, text) {
  const out = [];
  if (!/^[A-Za-z0-9._-]+\.txt$/.test(name)) out.push(`${name}: the file name must be plain letters, digits, dot, dash or underscore and end in .txt`);
  if (typeof text !== 'string' || text.includes('\r') || text.includes('\0')) return [...out, `${name}: not plain text with LF line ends`];
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  if (lines.length === 0) out.push(`${name}: the list is empty`);
  if (lines.length > MAX_LINES) out.push(`${name}: more than ${MAX_LINES} lines`);
  const seen = new Set();
  lines.forEach((line, i) => {
    const where = `${name} line ${i + 1}`;
    if (!URL_RE.test(line)) return out.push(`${where}: not a plain https://learn.microsoft.com/ address`);
    if (line.split('/').some((s) => s === '.' || s === '..')) out.push(`${where}: has a dot segment`);
    if (/%2e|%2f|%5c/i.test(line)) out.push(`${where}: has an encoded dot or slash`);
    if (seen.has(line)) out.push(`${where}: repeated address`);
    seen.add(line);
  });
  return out;
}

export function checkFolder(dir) {
  const problems = [];
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isFile()) { problems.push(`${e.name}: only plain files are allowed in ${dir}`); continue; }
    n += 1;
    problems.push(...listProblems(e.name, readFileSync(join(dir, e.name), 'utf8')));
  }
  return { n, problems };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const { n, problems } = checkFolder(process.argv[2] || '_lists');
  for (const p of problems) console.error(`FAIL ${p}`);
  console.log(`${n} list file(s) checked, ${problems.length} problem(s)`);
  process.exit(problems.length ? 1 : 0);
}
