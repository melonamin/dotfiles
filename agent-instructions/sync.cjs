#!/usr/bin/env node
// Generate native instruction files from the canonical shared agreement.
// Tracked copies hold shared.md only; live files also get hosts/<hostname>.md.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const args = process.argv.slice(2);
if (args.some(arg => !['--check', '--apply', '--live'].includes(arg)) ||
    (args.includes('--check') && args.includes('--apply'))) {
  console.error('Usage: node agent-instructions/sync.cjs [--check|--apply] [--live]');
  process.exit(2);
}
const repo = fs.realpathSync(path.resolve(__dirname, '..'));
const shared = fs.readFileSync(path.join(__dirname, 'shared.md'), 'utf8');
const targets = [path.join(repo, '.claude/CLAUDE.md'), path.join(repo, '.codex/AGENTS.md')]
  .map(target => ({ target, source: shared }));
if (args.includes('--live')) {
  if (!process.env.HOME) throw new Error('HOME is required for --live');
  const host = os.hostname().split('.')[0].toLowerCase();
  const hostFile = path.join(__dirname, 'hosts', `${host}.md`);
  const hasHostRules = fs.existsSync(hostFile);
  if (!hasHostRules) console.error(`note: no host rules at ${hostFile}; using shared.md only`);
  const source = hasHostRules ? `${shared.trimEnd()}\n\n${fs.readFileSync(hostFile, 'utf8')}` : shared;
  for (const target of [
    path.join(process.env.HOME, '.claude/CLAUDE.md'),
    path.join(process.env.CODEX_HOME || path.join(process.env.HOME, '.codex'), 'AGENTS.md'),
  ]) {
    // Host rules must never be written back into the repository through a symlink.
    if (fs.existsSync(target) && fs.realpathSync(target).startsWith(repo + path.sep)) {
      console.error(`refusing: ${target} resolves into the repository; make it a regular file`);
      process.exit(1);
    }
    targets.push({ target, source });
  }
}
let drift = false;
for (const { target, source } of targets) {
  const matches = fs.existsSync(target) && fs.readFileSync(target, 'utf8') === source;
  if (matches) {
    console.log(`ok: ${target}`);
  } else if (args.includes('--apply')) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    // Follow an existing file symlink instead of replacing its ownership model.
    fs.writeFileSync(target, source);
    console.log(`updated: ${target}`);
  } else {
    drift = true;
    console.error(`drift: ${target}`);
  }
}
process.exitCode = drift ? 1 : 0;
