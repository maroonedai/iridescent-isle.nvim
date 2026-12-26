import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('cli.mjs', import.meta.url));
const freshHome = () => mkdtempSync(join(tmpdir(), 'isle-'));
const run = (home, ...args) =>
  execFileSync(process.execPath, [cli, ...args], { env: { HOME: home, USERPROFILE: home }, encoding: 'utf8', stdio: 'pipe' });
const read = (...path) => readFileSync(join(...path), 'utf8');

test('every program installs, twice over', () => {
  const home = freshHome();
  for (const name of ['codex', 'muse', 'ghostty', 'kitty', 'tmux', 'alacritty', 'warp']) {
    run(home, name);
    run(home, name);
  }
  assert.ok(existsSync(join(home, '.codex/themes/iridescent-isle-bone.tmTheme')));
  for (const file of ['.config/ghostty/config', '.config/kitty/kitty.conf', '.tmux.conf', '.config/alacritty/alacritty.toml']) {
    assert.equal(read(home, file).match(/^(theme|include|source-file|import) .*iridescent-isle/gm).length, 1, file);
  }
});

test('--light replaces the dark variant and keeps other settings', () => {
  const home = freshHome();
  mkdirSync(join(home, '.config/kitty'), { recursive: true });
  writeFileSync(join(home, '.config/kitty/kitty.conf'), 'font_size 14\n');
  run(home, 'kitty');
  run(home, 'kitty', '--light');
  assert.equal(read(home, '.config/kitty/kitty.conf'), 'font_size 14\ninclude iridescent-isle-bone.conf\n');
});

test('an Alacritty config with its own [general] is left alone', () => {
  const home = freshHome();
  const path = join(home, '.config/alacritty/alacritty.toml');
  mkdirSync(join(home, '.config/alacritty'), { recursive: true });
  writeFileSync(path, '[general]\nlive_config_reload = true\n');
  assert.match(run(home, 'alacritty'), /Add to \[general\]/);
  assert.equal(read(path), '[general]\nlive_config_reload = true\n');
});

test('an unknown program prints the usage', () => {
  assert.throws(() => run(freshHome(), 'constructor'), /Usage:/);
});
