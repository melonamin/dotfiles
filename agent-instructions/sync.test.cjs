const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

test('sync detects drift without writing, then generates tracked and live copies', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-instructions-sync-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const repo = path.join(root, 'repo');
  const sourceDir = path.join(repo, 'agent-instructions');
  fs.mkdirSync(sourceDir, { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'sync.cjs'), path.join(sourceDir, 'sync.cjs'));
  const source = '# Working agreement\n\nExample instruction.\n';
  fs.writeFileSync(path.join(sourceDir, 'shared.md'), source);
  const home = path.join(root, 'home');
  const codexHome = path.join(root, 'custom-codex');
  fs.mkdirSync(path.join(home, '.claude'), { recursive: true });
  const linked = path.join(root, 'linked-claude.md');
  fs.writeFileSync(linked, 'old\n');
  fs.symlinkSync(linked, path.join(home, '.claude/CLAUDE.md'));
  const run = (...args) => spawnSync(process.execPath, [path.join(sourceDir, 'sync.cjs'), ...args], {
    encoding: 'utf8', env: { ...process.env, HOME: home, CODEX_HOME: codexHome }
  });
  assert.equal(run('--check', '--live').status, 1);
  assert.equal(fs.existsSync(path.join(repo, '.codex/AGENTS.md')), false);
  assert.equal(fs.readFileSync(linked, 'utf8'), 'old\n');
  assert.equal(run('--apply', '--live').status, 0);
  assert.equal(run('--check', '--live').status, 0);
  assert.equal(fs.readFileSync(path.join(codexHome, 'AGENTS.md'), 'utf8'), source);
  assert.equal(fs.readFileSync(linked, 'utf8'), source);
  assert.equal(fs.lstatSync(path.join(home, '.claude/CLAUDE.md')).isSymbolicLink(), true);
  fs.writeFileSync(path.join(sourceDir, 'shared.md'), source + 'Another instruction.\n');
  assert.equal(run('--check').status, 1);
  assert.equal(fs.readFileSync(linked, 'utf8'), source);
  assert.equal(run('--apply', '--check').status, 2);

  // Host rules reach live files only.
  const host = os.hostname().split('.')[0].toLowerCase();
  fs.mkdirSync(path.join(sourceDir, 'hosts'));
  fs.writeFileSync(path.join(sourceDir, 'hosts', `${host}.md`), '# Host\n');
  fs.writeFileSync(path.join(sourceDir, 'hosts', 'some-other-host.md'), '# Other\n');
  assert.equal(run('--apply', '--live').status, 0);
  assert.equal(fs.readFileSync(linked, 'utf8'), source + 'Another instruction.\n\n# Host\n');
  assert.equal(fs.readFileSync(path.join(repo, '.claude/CLAUDE.md'), 'utf8'), source + 'Another instruction.\n');

  // A live file symlinked to shared.md must not receive the combined text.
  const shared = path.join(sourceDir, 'shared.md');
  const before = fs.readFileSync(shared, 'utf8');
  fs.rmSync(path.join(home, '.claude/CLAUDE.md'));
  fs.symlinkSync(shared, path.join(home, '.claude/CLAUDE.md'));
  assert.equal(run('--apply', '--live').status, 1);
  assert.equal(fs.readFileSync(shared, 'utf8'), before);
});
