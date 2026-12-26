// Fails if the Neovim palette differs from palette.json, or if text in a built theme is below
// 4.5:1 on the background it sits on.
import { readFileSync } from 'node:fs';

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const alpha = (hex) => (hex.length === 9 ? parseInt(hex.slice(7), 16) / 255 : 1);
const over = (top, base) => rgb(top).map((v, i) => v * alpha(top) + base[i] * (1 - alpha(top)));
const luminance = (color) => {
  const [r, g, b] = color.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};

let failed = false;

const palettes = JSON.parse(readFileSync(new URL('palette.json', import.meta.url), 'utf8'));
const lua = readFileSync(new URL('colors/iridescent-isle.lua', import.meta.url), 'utf8');
for (const [variant, background] of [['midnight', 'dark'], ['bone', 'light']]) {
  const [, block] = lua.match(new RegExp(`^  ${background} = \\{\n([^}]+)`, 'm'));
  const neovim = Object.fromEntries([...block.matchAll(/(\w+) = '(#\w{6})'/g)].map(([, name, hex]) => [name, hex]));
  const { ansi_black, ansi_white, ...shared } = palettes[variant]; // Neovim sets these two with its terminal colors
  for (const name of new Set([...Object.keys(neovim), ...Object.keys(shared)])) {
    if (neovim[name] === shared[name]) continue;
    failed = true;
    console.error(`${variant}: ${name} is ${neovim[name]} in Neovim but ${shared[name]} in palette.json`);
  }
}

for (const variant of ['midnight', 'bone']) {
  const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
  const { colors, tokenColors, semanticTokenColors } = JSON.parse(read(`vscode/themes/${variant}.json`));
  const check = (name, foreground, background) => {
    const ratio = contrast(rgb(foreground), background);
    if (ratio >= 4.5) return;
    failed = true;
    console.error(`${variant}: ${name} is ${ratio.toFixed(2)}:1`);
  };

  // Code on the plain, current-line and diff backgrounds
  const editor = rgb(colors['editor.background']);
  const backgrounds = { editor, 'current line': over(colors['editor.lineHighlightBackground'], editor) };
  for (const kind of ['inserted', 'removed']) {
    const line = over(colors[`diffEditor.${kind}LineBackground`], editor);
    backgrounds[`${kind} text`] = over(colors[`diffEditor.${kind}TextBackground`], line);
  }
  const code = new Set([...tokenColors.map((t) => t.settings.foreground), ...Object.values(semanticTokenColors)]);
  code.delete(undefined);
  for (const [name, background] of Object.entries(backgrounds)) {
    for (const color of code) check(`${color} on ${name}`, color, background);
  }

  // Interface colors that come in foreground and background pairs
  for (const [key, color] of Object.entries(colors)) {
    const background = /foreground$/i.test(key) && colors[key.replace('foreground', 'background').replace('Foreground', 'Background')];
    if (background) check(key, color, over(background, rgb(colors['sideBar.background'])));
  }

  // Files in the side bar, including hovered and selected ones
  const sideBar = rgb(colors['sideBar.background']);
  const rows = { row: sideBar, 'hovered row': over(colors['list.hoverBackground'], sideBar), 'selected row': rgb(colors['list.activeSelectionBackground']) };
  for (const [key, color] of Object.entries(colors)) {
    if (!key.startsWith('gitDecoration.') || key.includes('ignored')) continue;
    for (const [name, background] of Object.entries(rows)) check(`${key} on ${name}`, color, background);
  }

  // JetBrains code on the plain, current-line and diff backgrounds, or on its own background
  const scheme = read(`jetbrains/themes/${variant}.xml`);
  const value = (xml, name) => {
    const match = xml.match(new RegExp(`name="${name}" value="(\\w{6})"`));
    return match && '#' + match[1];
  };
  const attributes = [...scheme.matchAll(/<option name="([^"]+)"><value>(.*)<\/value>/g)];
  const attribute = (name) => attributes.find(([, key]) => key === name)[2];
  const jetbrains = {
    editor: value(attribute('TEXT'), 'BACKGROUND'),
    'current line': value(scheme, 'CARET_ROW_COLOR'),
    'inserted text': value(attribute('DIFF_INSERTED'), 'BACKGROUND'),
    'modified text': value(attribute('DIFF_MODIFIED'), 'BACKGROUND'),
    'removed text': value(attribute('DIFF_DELETED'), 'BACKGROUND'),
  };
  for (const [, key, xml] of attributes) {
    const color = value(xml, 'FOREGROUND');
    if (!color || /BLACK|WHITE|CONSOLE_GRAY/.test(key)) continue; // terminal black and white are meant to blend in
    const own = value(xml, 'BACKGROUND');
    if (own && own !== color) check(`JetBrains ${key}`, color, rgb(own));
    if (own) continue;
    for (const [name, background] of Object.entries(jetbrains)) check(`JetBrains ${key} on ${name}`, color, rgb(background));
  }

  // Codex and Muse Code diffs
  const textmate = read(`textmate/iridescent-isle-${variant}.tmTheme`);
  for (const [, background] of textmate.matchAll(/<string>markup\.(?:inserted|deleted)<\/string>\s*<key>settings<\/key>\s*<dict>(?:(?!<\/dict>)[^])*?<key>background<\/key>\s*<string>(#\w{6})/g)) {
    for (const color of code) check(`TextMate ${color} on ${background}`, color, rgb(background));
  }

  // Claude Code draws on the terminal's background
  const { overrides } = JSON.parse(read(`claude-code/themes/iridescent-isle-${variant}.json`));
  for (const [name, color] of Object.entries(overrides)) {
    if (/background|^selectionBg|^diff/i.test(name)) check(`Claude Code text on ${name}`, overrides.text, rgb(color));
    else if (!/^(inverseText|subtle|rate_limit_empty|promptBorder)$/.test(name)) check(`Claude Code ${name}`, color, editor);
  }

  // tmux styles without their own background sit on the status line
  const tmux = read(`terminals/tmux/iridescent-isle-${variant}.conf`);
  const [, statusLine] = tmux.match(/status-style ".*bg=(#\w{6})/);
  for (const [, name, foreground, , background] of tmux.matchAll(/^set -gq (\S+) "fg=(#\w{6})(,bg=(#\w{6}))?/gm)) {
    if (!name.includes('border')) check(`tmux ${name}`, foreground, rgb(background ?? statusLine));
  }
}
process.exit(failed ? 1 : 0);
