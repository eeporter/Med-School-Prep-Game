import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildList, ROOT, LIST_PATH, HER_OWN } from '../scripts/build-elissa-updates.mjs';

const { list, text, problems } = buildList();
const saved = readFileSync(new URL(`../${LIST_PATH}`, import.meta.url), 'utf8');
const startHere = readFileSync(new URL('../docs/START-HERE.md', import.meta.url), 'utf8');
const kit = readFileSync(new URL('../docs/claude-prompts.md', import.meta.url), 'utf8');

test('the update list for Elissa matches the files (run npm run updates if this fails)', () => {
  assert.deepEqual(problems, []);
  assert.equal(saved, text);
});

test('the list carries the kit, every study guide and the files in for-elissa', () => {
  const to = list.files.flatMap((f) => f.to);
  assert.ok(to.includes('START HERE - Claude read this first.md'));
  assert.ok(to.includes('CLAUDE.md'));
  assert.ok(to.includes('claude-prompts-for-elissa.md'));
  assert.ok(to.includes('study-guides/README.md'));
  assert.ok(to.filter((p) => p.startsWith('study-guides/')).length > 70);
  assert.ok(!to.includes('README.md'), 'the for-elissa README stays in the repository');
  assert.equal(list.kit, kit.match(/^Version (\S+)/m)[1]);
});

test('her own files are never in the list', () => {
  const to = list.files.flatMap((f) => f.to);
  assert.ok(HER_OWN.includes('audit/findings.md'));
  for (const own of HER_OWN) {
    assert.ok(!to.includes(own), own);
  }
  for (const f of list.files) {
    assert.doesNotMatch(f.from, /\.pdf$/i);
    for (const p of f.to) assert.doesNotMatch(p, /^\/|\.\.|^documents\//, p);
  }
});

test('every entry has a full link her Claude can open', () => {
  for (const f of list.files) {
    assert.ok(f.url.startsWith('https://raw.githubusercontent.com/eeporter/Med-School-Prep-Game/main/'), f.url);
    assert.match(f.version, /^[0-9a-f]{12}$/);
    assert.ok(['kit', 'guide', 'file'].includes(f.kind));
  }
});

test('START HERE points at the list and the kit carries the same START HERE text', () => {
  assert.ok(startHere.includes(`https://raw.githubusercontent.com/eeporter/Med-School-Prep-Game/main/${LIST_PATH}`));
  assert.match(startHere, /UPDATE CHECK/);
  assert.match(kit, /UPDATE CHECK FIRST/);
  const body = startHere.split('\n').slice(2).join('\n').trim();
  assert.ok(kit.includes(body), 'the Setup guide box in claude-prompts.md must match docs/START-HERE.md');
});

test('START HERE names every one of her own files as never touched', () => {
  for (const own of HER_OWN) assert.ok(startHere.includes(own.replace(/^audit\//, '')), own);
});

test('the list never names a private email address', () => {
  assert.doesNotMatch(saved, /@[a-z0-9-]+\.(com|edu|org)/i);
  assert.ok(ROOT);
});
