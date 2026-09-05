#!/usr/bin/env node
// Generate native instruction files from the canonical shared agreement.
const fs = require('node:fs');
const path = require('node:path');

const args = process.argv.slice(2);
if (args.some(arg => !['--check', '--apply', '--live'].includes(arg)) ||
    (args.includes('--check') && args.includes('--apply'))) {
  console.error('Usage: node agent-instructions/sync.cjs [--check|--apply] [--live]');
  process.exit(2);
}
const repo = path.resolve(__dirname, '..');
const targets = [path.join(repo, '.claude/CLAUDE.md'), path.join(repo, '.codex/AGENTS.md')];
if (args.includes('--live')) {
  if (!process.env.HOME) throw new Error('HOME is required for --live');
  targets.push(path.join(process.env.HOME, '.claude/CLAUDE.md'));
  targets.push(path.join(process.env.CODEX_HOME || path.join(process.env.HOME, '.codex'), 'AGENTS.md'));
}
const source = fs.readFileSync(path.join(__dirname, 'shared.md'));
let drift = false;
for (const target of targets) {
  const matches = fs.existsSync(target) && fs.readFileSync(target).equals(source);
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
