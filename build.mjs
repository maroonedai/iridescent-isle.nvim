// Fills each editor's template with each palette. A color is a palette name, with an
// optional opacity ("accent/20") or mix over the background ("accent~20") in percent.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const write = (path, text) => {
  const url = new URL(path, import.meta.url);
  mkdirSync(new URL('.', url), { recursive: true });
  writeFileSync(url, text);
};

const toHex = (value) => Math.round(value).toString(16).toUpperCase().padStart(2, '0');
const mix = (from, to, amount) => {
  const channel = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
  return '#' + [1, 3, 5].map((i) => toHex(channel(from, i) + (channel(to, i) - channel(from, i)) * amount)).join('');
};

const resolver = (palette) => (color) => {
  const [, name, operator, percent] = color.match(/^(\w+)(?:([/~])(\d+))?$/) ?? [];
  if (!palette[name]) throw new Error(`Unknown palette color: ${color}`);
  if (operator === '/') return palette[name] + toHex((percent / 100) * 255);
  if (operator === '~') return mix(palette.bg, palette[name], percent / 100);
  return palette[name];
};

const mapValues = (object, fn) => Object.fromEntries(Object.entries(object).map(([k, v]) => [k, fn(v)]));

function buildVSCode(variant, color) {
  const template = read('vscode/template.json');
  const theme = {
    name: variant.label,
    type: variant.dark ? 'dark' : 'light',
    semanticHighlighting: true,
    colors: mapValues(template.colors, color),
    tokenColors: template.tokenColors.map(({ name, scope, foreground, fontStyle }) => ({
      name,
      scope,
      settings: { ...(foreground && { foreground: color(foreground) }), ...(fontStyle && { fontStyle }) },
    })),
    semanticTokenColors: mapValues(template.semanticTokenColors, color),
  };
  write(`vscode/themes/${variant.id}.json`, JSON.stringify(theme, null, 2) + '\n');
}

// JetBrains' own themes take most colors from numbered ramps that run from dark to light.
// Islands (2026) has gray-10 to gray-160. Its parent theme, and Islands in 2025.3, have Gray1 to Gray14.
function jetbrainsRamps(dark, color) {
  const hues = { blue: 'accent', purple: 'accent', green: 'ok', red: 'error', yellow: 'warn', orange: 'warn', teal: 'hint' };
  const [ink, paper] = dark ? ['bg', 'fg'] : ['fg', 'bg'];
  const at = (stops, step) => {
    const end = stops.findIndex(([position]) => position >= step);
    if (end <= 0) return color(stops.at(end)[1]);
    const [[from, a], [to, b]] = [stops[end - 1], stops[end]];
    return mix(color(a), color(b), (step - from) / (to - from));
  };
  const grays = dark
    ? [[10, 'bg'], [20, 'surface'], [30, 'raised'], [50, 'border'], [70, 'faint'], [90, 'muted'], [130, 'fg']]
    : [[40, 'fg'], [70, 'muted'], [90, 'faint'], [120, 'border'], [140, 'raised'], [150, 'surface'], [160, 'bg']];
  const oldGrays = dark
    ? [[1, 'bg'], [2, 'surface'], [3, 'raised'], [5, 'border'], [7, 'faint'], [9, 'muted'], [12, 'fg']]
    : [[4, 'fg'], [6, 'muted'], [7, 'faint'], [9, 'border'], [12, 'raised'], [13, 'surface'], [14, 'bg']];

  const ramps = { white: color(paper), black: color(ink), 'Gray1.5': color('surface') };
  for (let i = 1; i <= 16; i++) {
    ramps[`gray-${i * 10}`] = at(grays, i * 10);
    ramps[`Gray${i}`] = at(oldGrays, i);
    for (const [name, hue] of Object.entries(hues)) {
      ramps[`${name}-${i * 10}`] = at([[0, ink], [dark ? 10 : 8, hue], [16, paper]], i);
      ramps[name[0].toUpperCase() + name.slice(1) + i] = at([[0, ink], [dark ? 7 : 4, hue], [14, paper]], i);
    }
  }
  return ramps;
}

function jetbrainsScheme(variant, template, color) {
  const option = (name, value) => `<option name="${name}" value="${value}"/>`;
  const hex = (value) => color(value).slice(1);
  const effects = { box: 0, underline: 1, wave: 2, strikeout: 3 };
  const attribute = ({ foreground, background, stripe, fontStyle, ...effect }) => {
    const options = [];
    if (foreground) options.push(option('FOREGROUND', hex(foreground)));
    if (background) options.push(option('BACKGROUND', hex(background)));
    if (fontStyle) options.push(option('FONT_TYPE', { bold: 1, italic: 2 }[fontStyle]));
    for (const [type, value] of Object.entries(effect)) {
      options.push(option('EFFECT_COLOR', hex(value)), option('EFFECT_TYPE', effects[type]));
    }
    if (stripe) options.push(option('ERROR_STRIPE_COLOR', hex(stripe)));
    return `<value>${options.join('')}</value>`;
  };
  return [
    `<scheme name="${variant.label}" version="142" parent_scheme="${variant.dark ? 'Darcula' : 'Default'}">`,
    '  <colors>',
    ...Object.entries(template.schemeColors).map(([name, value]) => `    ${option(name, hex(value))}`),
    '  </colors>',
    '  <attributes>',
    ...Object.entries(template.schemeAttributes).map(([name, value]) => `    <option name="${name}">${attribute(value)}</option>`),
    '  </attributes>',
    '</scheme>',
    '',
  ].join('\n');
}

function buildJetBrains(variant, color) {
  const template = read('jetbrains/template.json');
  const theme = {
    name: variant.label,
    author: 'maroonedai',
    dark: variant.dark,
    parentTheme: variant.dark ? 'Islands Dark' : 'Islands Light',
    editorScheme: variant.label,
    colors: { ...jetbrainsRamps(variant.dark, color), ...mapValues(template.colors, color) },
    ui: mapValues(template.ui, color),
    icons: { ColorPalette: mapValues(template.iconPalette, color) },
  };
  write(`jetbrains/themes/${variant.id}.theme.json`, JSON.stringify(theme, null, 2) + '\n');
  write(`jetbrains/themes/${variant.id}.xml`, jetbrainsScheme(variant, template, color));
}

function buildClaudeCode(variant, color) {
  const overrides = mapValues(read('claude-code/template.json'), color);
  // The palette has no orange or pink
  const orange = mix(color('error'), color('warn'), 0.5);
  overrides.orange_FOR_SUBAGENTS_ONLY = overrides.rainbow_orange = orange;
  overrides.pink_FOR_SUBAGENTS_ONLY = mix(color('error'), color('accent'), 0.5);
  // Animated text fades between a color and its shimmer
  const shimmer = (name) => mix(overrides[name], color('fg'), 0.4);
  for (const name of ['claude', 'warning', 'permission', 'promptBorder', 'inactive', 'fastMode']) {
    overrides[`${name}Shimmer`] = shimmer(name);
  }
  for (const name of Object.keys(overrides).filter((name) => name.startsWith('rainbow_'))) {
    overrides[`${name}_shimmer`] = shimmer(name);
  }
  const theme = { name: variant.label, base: variant.dark ? 'dark' : 'light', overrides };
  write(`claude-code/themes/${variant.file}.json`, JSON.stringify(theme, null, 2) + '\n');
}

// Apple property list, for .tmTheme and .itermcolors
const plist = (value, indent = '') => {
  if (typeof value === 'number') return `${indent}<real>${value}</real>`;
  if (typeof value === 'string') return `${indent}<string>${value}</string>`;
  const inner = indent + '  ';
  if (Array.isArray(value)) return [`${indent}<array>`, ...value.map((v) => plist(v, inner)), `${indent}</array>`].join('\n');
  const entries = Object.entries(value).flatMap(([k, v]) => [`${inner}<key>${k}</key>`, plist(v, inner)]);
  return [`${indent}<dict>`, ...entries, `${indent}</dict>`].join('\n');
};

const plistFile = (value) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    plist(value),
    '</plist>',
    '',
  ].join('\n');

// Codex and Muse Code. Code gets the same colors as in VS Code.
function buildTextMate(variant, color) {
  const { global, rules } = read('textmate/template.json');
  const { tokenColors } = read('vscode/template.json');
  const theme = {
    name: variant.label,
    settings: [
      { settings: mapValues(global, color) },
      ...[...tokenColors, ...rules].map(({ name, scope, foreground, background, fontStyle }) => ({
        name,
        scope: scope.join(', '),
        settings: {
          ...(foreground && { foreground: color(foreground) }),
          ...(background && { background: color(background) }),
          ...(fontStyle && { fontStyle }),
        },
      })),
    ],
  };
  write(`textmate/${variant.file}.tmTheme`, plistFile(theme));
}

// Terminals, with the same 16 colors as the terminal in VS Code
function buildTerminals(variant, color) {
  const { colors } = read('vscode/template.json');
  const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
  const ansi = (prefix) => names.map((name) => color(colors[`terminal.${prefix}${name[0].toUpperCase()}${name.slice(1)}`]));
  const [normal, bright] = [ansi('ansi'), ansi('ansiBright')];
  const all = [...normal, ...bright];
  const [bg, fg, cursor, selection] = ['bg', 'fg', 'accent', 'selection'].map(color);
  const writeLines = (path, lines) => write(`terminals/${path}`, lines.join('\n') + '\n');

  writeLines(`ghostty/${variant.file}`, [
    ...all.map((value, i) => `palette = ${i}=${value}`),
    `background = ${bg}`,
    `foreground = ${fg}`,
    `cursor-color = ${cursor}`,
    `cursor-text = ${bg}`,
    `selection-background = ${selection}`,
    `selection-foreground = ${fg}`,
  ]);

  writeLines(`kitty/${variant.file}.conf`, [
    `## name: ${variant.label}`,
    '## license: MIT',
    ...all.map((value, i) => `color${i} ${value}`),
    `background ${bg}`,
    `foreground ${fg}`,
    `cursor ${cursor}`,
    `cursor_text_color ${bg}`,
    `selection_background ${selection}`,
    `selection_foreground ${fg}`,
    `url_color ${cursor}`,
    `active_border_color ${cursor}`,
    `inactive_border_color ${color('border')}`,
    `active_tab_foreground ${bg}`,
    `active_tab_background ${cursor}`,
    `inactive_tab_foreground ${color('muted')}`,
    `inactive_tab_background ${color('surface')}`,
  ]);

  const table = (name, entries) => [`[colors.${name}]`, ...entries.map(([key, value]) => `${key} = "${value}"`), ''];
  write(
    `terminals/alacritty/${variant.file}.toml`,
    [
      ...table('primary', [['background', bg], ['foreground', fg]]),
      ...table('cursor', [['text', bg], ['cursor', cursor]]),
      ...table('selection', [['text', fg], ['background', selection]]),
      ...table('normal', names.map((name, i) => [name, normal[i]])),
      ...table('bright', names.map((name, i) => [name, bright[i]])),
    ].join('\n'),
  );

  const components = (hex) => ({
    'Color Space': 'sRGB',
    'Red Component': parseInt(hex.slice(1, 3), 16) / 255,
    'Green Component': parseInt(hex.slice(3, 5), 16) / 255,
    'Blue Component': parseInt(hex.slice(5, 7), 16) / 255,
  });
  const iterm2 = {
    ...Object.fromEntries(all.map((value, i) => [`Ansi ${i} Color`, value])),
    'Background Color': bg,
    'Foreground Color': fg,
    'Bold Color': fg,
    'Link Color': cursor,
    'Cursor Color': cursor,
    'Cursor Text Color': bg,
    'Selection Color': selection,
    'Selected Text Color': fg,
  };
  write(`terminals/iterm2/${variant.file}.itermcolors`, plistFile(mapValues(iterm2, components)));

  const warpColors = (values) => names.map((name, i) => `    ${name}: "${values[i]}"`);
  writeLines(`warp/${variant.file}.yaml`, [
    `name: ${variant.label}`,
    `accent: "${cursor}"`,
    `cursor: "${cursor}"`,
    `background: "${bg}"`,
    `foreground: "${fg}"`,
    `details: ${variant.dark ? 'darker' : 'lighter'}`,
    'terminal_colors:',
    '  normal:',
    ...warpColors(normal),
    '  bright:',
    ...warpColors(bright),
  ]);
}

function buildTmux(variant, color) {
  const style = ({ attributes, ...colors }) =>
    [...Object.entries(colors).map(([key, value]) => `${key}=${color(value)}`), attributes].filter(Boolean).join(',');
  // -q skips options that an older tmux doesn't have
  const options = Object.entries(read('terminals/tmux/template.json')).map(
    ([name, value]) => `set -gq ${name} "${typeof value === 'string' ? color(value) : style(value)}"`,
  );
  write(`terminals/tmux/${variant.file}.conf`, options.join('\n') + '\n');
}

const palettes = read('palette.json');
for (const variant of [
  { id: 'midnight', file: 'iridescent-isle-midnight', label: 'Iridescent Isle Midnight', dark: true },
  { id: 'bone', file: 'iridescent-isle-bone', label: 'Iridescent Isle Bone', dark: false },
]) {
  const color = resolver(palettes[variant.id]);
  buildVSCode(variant, color);
  buildJetBrains(variant, color);
  buildClaudeCode(variant, color);
  buildTextMate(variant, color);
  buildTerminals(variant, color);
  buildTmux(variant, color);
}
