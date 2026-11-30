// Builds docs/updates-for-elissa.json: the list of files Elissa's own Claude
// copies into her "Handoff documentation" folder at the start of each chat
// (see UPDATE CHECK in docs/START-HERE.md).
//
// Every file under study-guides/ and for-elissa/ is listed automatically, so
// adding a file there is all it takes to send it to her. Each entry carries a
// short version (part of the file's SHA-256), which changes whenever the file
// changes; her Claude compares it with the version it last copied.
//
//   node scripts/build-elissa-updates.mjs          rewrite the list
//   node scripts/build-elissa-updates.mjs --check  fail if the list is stale
//
// The test suite runs the check, so a changed file without a refreshed list
// fails CI.

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const LIST_PATH = 'docs/updates-for-elissa.json';
const RAW = 'https://raw.githubusercontent.com/eeporter/Med-School-Prep-Game/main/';

// Only plain text goes to Elissa through GitHub. The repository is public, so
// course PDFs and personal notes never go here: they stay in Google Drive.
export const TEXT_TYPES = new Set(['.md', '.txt', '.csv', '.json']);
export const MAX_BYTES = 512 * 1024;

// Files in her folder that only her own chats write. The list never names
// them, so an update can never overwrite her logs.
export const HER_OWN = [
  'struggle-log.md', 'setup-progress.md', 'kit-sync.md', 'question-requests-waiting.md',
  'audit/findings.md', 'audit/coverage-tracker.md', 'audit/game-coverage.md', 'audit/recent-changes-register.md',
];

// The prompt kit itself, under the names her folder uses.
const KIT = [
  { from: 'docs/START-HERE.md', to: ['START HERE - Claude read this first.md', 'CLAUDE.md'] },
  { from: 'docs/claude-prompts.md', to: ['claude-prompts-for-elissa.md'] },
];

// Folders mirrored into her folder. study-guides keeps its name; anything in
// for-elissa/ lands at the same place in her folder (for-elissa/audit/x.md
// becomes audit/x.md).
const FOLDERS = [
  { dir: 'study-guides', as: 'study-guides', kind: 'guide' },
  { dir: 'for-elissa', as: '', kind: 'file' },
];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith('.')) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const posix = (p) => p.split(sep).join('/');
const version = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 12);
const url = (path) => RAW + path.split('/').map(encodeURIComponent).join('/');

export function kitVersion(root = ROOT) {
  const kit = readFileSync(join(root, 'docs/claude-prompts.md'), 'utf8');
  const m = kit.match(/^Version (\d+(?:\.\d+)*)/m);
  if (!m) throw new Error('docs/claude-prompts.md has no "Version N.N" line');
  return m[1];
}

export function buildList(root = ROOT) {
  const problems = [];
  const files = [];
  const add = (from, to, kind) => {
    const buf = readFileSync(join(root, from));
    if (!TEXT_TYPES.has(extname(from).toLowerCase())) {
      problems.push(`${from}: only text files (${[...TEXT_TYPES].join(' ')}) can go to Elissa through GitHub; PDFs stay in Google Drive`);
    } else if (buf.length > MAX_BYTES) {
      problems.push(`${from}: over ${MAX_BYTES / 1024} KB, too big for her Claude to copy`);
    }
    files.push({ from, to, kind, version: version(buf), url: url(from) });
  };
  for (const k of KIT) add(k.from, k.to, 'kit');
  for (const f of FOLDERS) {
    const dir = join(root, f.dir);
    if (!existsSync(dir)) continue;
    for (const full of walk(dir)) {
      const inside = posix(relative(dir, full));
      if (f.dir === 'for-elissa' && inside === 'README.md') continue; // explains the folder to Emily's Claude
      add(posix(relative(root, full)), [f.as ? `${f.as}/${inside}` : inside], f.kind);
    }
  }
  for (const f of files) {
    for (const to of f.to) {
      if (HER_OWN.includes(to)) problems.push(`${f.from}: would overwrite ${to}, which only Elissa's own chats write`);
    }
  }
  const seen = new Map();
  for (const f of files) {
    for (const to of f.to) {
      if (seen.has(to)) problems.push(`${to}: both ${seen.get(to)} and ${f.from} would be copied there`);
      seen.set(to, f.from);
    }
  }
  const list = {
    about: 'Files Emily keeps up to date in Elissa\'s Handoff documentation folder. Her Claude reads this at the start of each chat (UPDATE CHECK in START HERE) and copies any file whose version changed. Built by scripts/build-elissa-updates.mjs; do not edit by hand.',
    kit: kitVersion(root),
    files,
  };
  return { list, text: JSON.stringify(list, null, 2) + '\n', problems };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { text, problems } = buildList();
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  const path = join(ROOT, LIST_PATH);
  if (process.argv.includes('--check')) {
    const now = existsSync(path) ? readFileSync(path, 'utf8') : '';
    if (now !== text) {
      console.error(`${LIST_PATH} is out of date: run npm run updates`);
      process.exit(1);
    }
    console.log(`${LIST_PATH} is up to date`);
  } else {
    writeFileSync(path, text);
    console.log(`wrote ${LIST_PATH}`);
  }
}
