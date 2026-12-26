#!/usr/bin/env node
// Installs the theme for programs that would otherwise need a clone and a few commands.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const home = homedir();
const config = process.env.XDG_CONFIG_HOME || join(home, '.config');
const dark = 'iridescent-isle-midnight';
const light = 'iridescent-isle-bone';

// Copies both variants of a theme and returns the folder they are in
function copy(source, target, extension = '') {
  mkdirSync(target, { recursive: true });
  for (const name of [dark, light]) {
    const file = name + extension;
    copyFileSync(fileURLToPath(new URL(`${source}/${file}`, import.meta.url)), join(target, file));
  }
  return target;
}

const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');

function write(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
  console.log(`Updated ${path}`);
}

// Ends the config with `line`, in place of one an earlier run added
function setLine(path, line, earlier) {
  const lines = read(path).split('\n').filter((old) => !earlier.test(old));
  while (lines.at(-1) === '') lines.pop();
  write(path, [...lines, line, ''].join('\n'));
}

const programs = {
  codex() {
    copy('textmate', join(process.env.CODEX_HOME || join(home, '.codex'), 'themes'), '.tmTheme');
    return 'Run /theme in Codex.';
  },
  muse() {
    copy('textmate', join(config, 'muse', 'themes'), '.tmTheme');
    return 'Run /theme in Muse Code.';
  },
  ghostty() {
    const dir = join(config, 'ghostty');
    copy('terminals/ghostty', join(dir, 'themes'));
    setLine(join(dir, 'config'), `theme = dark:${dark},light:${light}`, /^theme\s*=.*iridescent-isle/);
    return 'Delete any old colors from your config and reload Ghostty.';
  },
  kitty(theme) {
    const dir = process.env.KITTY_CONFIG_DIRECTORY || join(config, 'kitty');
    copy('terminals/kitty', dir, '.conf');
    setLine(join(dir, 'kitty.conf'), `include ${theme}.conf`, /^include .*iridescent-isle/);
    return 'Restart kitty.';
  },
  tmux(theme) {
    const dir = copy('terminals/tmux', join(config, 'tmux'), '.conf');
    const xdg = join(dir, 'tmux.conf');
    const path = !existsSync(join(home, '.tmux.conf')) && existsSync(xdg) ? xdg : join(home, '.tmux.conf');
    setLine(path, `source-file "${join(dir, `${theme}.conf`)}"`, /^source-file .*iridescent-isle/);
    return 'Restart tmux, or source the config again.';
  },
  alacritty(theme) {
    const dir = join(config, 'alacritty');
    const path = join(dir, 'alacritty.toml');
    const themes = copy('terminals/alacritty', join(dir, 'themes'), '.toml');
    const line = `import = [${JSON.stringify(join(themes, `${theme}.toml`))}]`;
    const text = read(path);
    const ours = /^import = \[".*iridescent-isle-\w+\.toml"\]$/m;
    if (ours.test(text)) write(path, text.replace(ours, () => line));
    // Merging into someone's own TOML tables is left to them
    else if (/^\s*(\[general\]|(general\.)?import\s*=)/m.test(text)) return `Add to [general] in ${path}: ${line}`;
    else write(path, `${text}${text && '\n'}[general]\n${line}\n`);
    return 'Alacritty reloads by itself.';
  },
  warp() {
    const data = process.env.XDG_DATA_HOME || join(home, '.local', 'share');
    const dir = process.platform === 'darwin' ? join(home, '.warp') : join(data, 'warp-terminal');
    copy('terminals/warp', join(dir, 'themes'), '.yaml');
    return 'Pick it in Settings > Appearance > Themes.';
  },
  iterm2(theme) {
    const dir = copy('terminals/iterm2', join(config, 'iridescent-isle'), '.itermcolors');
    const file = join(dir, `${theme}.itermcolors`);
    if (process.platform === 'darwin') spawnSync('open', [file]);
    return `Pick it in Settings > Profiles > Colors > Color Presets. The file is ${file}`;
  },
};

const [name, ...flags] = process.argv.slice(2);
if (!Object.hasOwn(programs, name ?? '') || flags.some((flag) => flag !== '--light')) {
  console.error(`Usage: npx iridescent-isle <program> [--light]\n\nPrograms: ${Object.keys(programs).join(', ')}`);
  process.exit(1);
}
console.log(programs[name](flags.length ? light : dark));
