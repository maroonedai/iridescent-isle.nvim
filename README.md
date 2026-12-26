<h1 align="center">
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png">
  <img src="assets/banner-dark.png" alt="Iridescent Isle: a dark and light theme for editors, terminals and AI tools">
</picture>
</h1>

<p align="center">
  <a href="https://github.com/maroonedai/iridescent-isle.nvim/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/maroonedai/iridescent-isle.nvim/ci.yml?branch=main&style=flat-square&labelColor=141318&label=ci" alt="CI status"></a>
  <a href="https://neovim.io"><img src="https://img.shields.io/badge/Neovim-0.8%2B-8FCFA3?style=flat-square&labelColor=141318&logo=neovim&logoColor=8FCFA3" alt="Neovim 0.8 or newer"></a>
  <a href="#vs-code"><img src="https://img.shields.io/badge/VS%20Code-1.90%2B-85BCEB?style=flat-square&labelColor=141318" alt="VS Code 1.90 or newer"></a>
  <a href="#jetbrains-ides"><img src="https://img.shields.io/badge/JetBrains-2025.3%2B-E5BE7D?style=flat-square&labelColor=141318" alt="JetBrains IDEs 2025.3 or newer"></a>
  <a href="https://github.com/maroonedai/iridescent-isle.nvim/stargazers"><img src="https://img.shields.io/github/stars/maroonedai/iridescent-isle.nvim?style=flat-square&labelColor=141318&color=9D8CFF" alt="GitHub stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/maroonedai/iridescent-isle.nvim?style=flat-square&labelColor=141318&color=85BCEB" alt="License"></a>
</p>

<p align="center">
  <a href="#neovim">Neovim</a> ·
  <a href="#vs-code">VS Code</a> ·
  <a href="#jetbrains-ides">JetBrains</a> ·
  <a href="#ai-coding-tools">AI tools</a> ·
  <a href="#terminals">Terminals</a> ·
  <a href="#neovim-plugins">Neovim plugins</a> ·
  <a href="#palette">Palette</a>
</p>

Iridescent Isle is a theme for your editor, your terminal and your AI coding tools, built on the [marooned.ai](https://www.marooned.ai) palette: violet accents over near-black **Midnight** or warm **Bone**.

### Midnight

**Neovim**

<img src="assets/preview-dark.png" alt="Python code in Neovim with the dark variant, showing neo-tree, gitsigns, diagnostics and lualine">

<table>
<tr>
<td width="50%" valign="top">
<b>VS Code</b><br><br>
<img src="assets/vscode-midnight.png" alt="Python code in VS Code with the Midnight variant">
</td>
<td width="50%" valign="top">
<b>JetBrains</b><br><br>
<img src="assets/jetbrains-midnight.png" alt="Java code in IntelliJ IDEA with the Midnight variant">
</td>
</tr>
</table>

### Bone

**Neovim**

<img src="assets/preview-light.png" alt="Python code in Neovim with the light variant, showing neo-tree, gitsigns, diagnostics and lualine">

<table>
<tr>
<td width="50%" valign="top">
<b>VS Code</b><br><br>
<img src="assets/vscode-bone.png" alt="Python code in VS Code with the Bone variant">
</td>
<td width="50%" valign="top">
<b>JetBrains</b><br><br>
<img src="assets/jetbrains-bone.png" alt="Java code in IntelliJ IDEA with the Bone variant">
</td>
</tr>
</table>

## Features

- **Two variants, one theme.** Switching between dark and light is one setting: `background` in Neovim, the theme picker in VS Code and JetBrains.
- **Readable in both.** Every text and syntax color has a contrast ratio of at least 4.5:1 against the editor background. Only line numbers and other non-text are fainter.
- **Covers the whole editor.** Syntax, semantic tokens, diagnostics, diffs and the built-in terminal, plus the full window in VS Code and JetBrains.
- **Nothing to configure.** In Neovim it is one Lua file with no dependencies and no `setup()` call.

## Installation

### Neovim

Requires Neovim 0.8 or newer and a terminal with true color support.

[lazy.nvim](https://github.com/folke/lazy.nvim):

```lua
{
  'maroonedai/iridescent-isle.nvim',
  lazy = false,
  priority = 1000,
  config = function()
    vim.cmd.colorscheme('iridescent-isle')
  end,
}
```

<details>
<summary>Other plugin managers</summary>

<br>

`vim.pack`, built into Neovim 0.12:

```lua
vim.pack.add({ 'https://github.com/maroonedai/iridescent-isle.nvim' })
vim.cmd.colorscheme('iridescent-isle')
```

[mini.deps](https://github.com/nvim-mini/mini.deps):

```lua
MiniDeps.add('maroonedai/iridescent-isle.nvim')
vim.cmd.colorscheme('iridescent-isle')
```

[vim-plug](https://github.com/junegunn/vim-plug), with `colorscheme iridescent-isle` after `plug#end()`:

```vim
Plug 'maroonedai/iridescent-isle.nvim'
```

</details>

### VS Code

Not on the Marketplace yet. [Build the package](CONTRIBUTING.md#every-other-theme), then choose **Install from VSIX…** in the Extensions view's menu. Run **Preferences: Color Theme** to pick a variant.

### JetBrains IDEs

Requires version 2025.3 or newer. Not on the Marketplace yet. [Build the package](CONTRIBUTING.md#every-other-theme), then choose **Settings | Plugins | ⚙ | Install Plugin from Disk…**. Pick a variant in **Settings | Appearance & Behavior | Appearance**.

### AI coding tools

These themes come as ready-made files. Get them once:

```sh
git clone --depth 1 https://github.com/maroonedai/iridescent-isle.nvim ~/.iridescent-isle
```

The names below end in `midnight`. Use `bone` for the light variant.

| Tool | Install | Pick it |
| --- | --- | --- |
| [Claude Code](https://code.claude.com) | `/plugin install iridescent-isle --marketplace maroonedai/iridescent-isle.nvim` (no clone needed) | `/theme` |
| [Codex](https://github.com/openai/codex) | `mkdir -p ~/.codex/themes && cp ~/.iridescent-isle/textmate/*.tmTheme ~/.codex/themes/` | `/theme` |
| Muse Code | `mkdir -p ~/.config/muse/themes && cp ~/.iridescent-isle/textmate/*.tmTheme ~/.config/muse/themes/` | `/theme` |
| [GitHub Copilot CLI](https://github.com/github/copilot-cli) | Set your [terminal's theme](#terminals) | `/settings theme default` |

Each tool draws on your terminal's background, so use the matching terminal theme too. What the tools don't let a theme change:

- **Claude Code:** colors of the code inside a diff.
- **Codex:** the blue bar on the selected menu row.
- **Muse Code:** the diff backgrounds, and the faded text of removed lines.
- **Copilot CLI:** it has no custom themes. Its `default` theme uses your terminal's 16 colors.

<table>
<tr>
<td width="50%" valign="top">
<b>Claude Code</b><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/claude-code-bone.png">
  <img src="assets/claude-code-midnight.png" alt="Claude Code asking to approve an edit">
</picture>
</td>
<td width="50%" valign="top">
<b>Codex</b><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/codex-bone.png">
  <img src="assets/codex-midnight.png" alt="Codex asking to approve an edit">
</picture>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<b>Copilot CLI</b><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/copilot-bone.png">
  <img src="assets/copilot-midnight.png" alt="GitHub Copilot CLI asking to approve an edit">
</picture>
</td>
<td width="50%" valign="top">
<b>Muse Code</b><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/muse-code-bone.png">
  <img src="assets/muse-code-midnight.png" alt="Muse Code showing an edit">
</picture>
</td>
</tr>
</table>

### Terminals

Neovim, VS Code and JetBrains already color their built-in terminals. For the rest, clone the repository [as above](#ai-coding-tools), then:

| Terminal | Setup |
| --- | --- |
| [Ghostty](https://ghostty.org) | `mkdir -p ~/.config/ghostty/themes && cp ~/.iridescent-isle/terminals/ghostty/* ~/.config/ghostty/themes/`, then add `theme = dark:iridescent-isle-midnight,light:iridescent-isle-bone` to its config. It follows your system's light or dark mode. |
| [kitty](https://sw.kovidgoyal.net/kitty/) | Add `include ~/.iridescent-isle/terminals/kitty/iridescent-isle-midnight.conf` to `kitty.conf` |
| [Alacritty](https://alacritty.org) | Add `~/.iridescent-isle/terminals/alacritty/iridescent-isle-midnight.toml` to `import` under `[general]` in `alacritty.toml` |
| [iTerm2](https://iterm2.com) | **Settings, Profiles, Colors, Color Presets, Import**, then choose the file in `terminals/iterm2` |
| [Warp](https://www.warp.dev) | `mkdir -p ~/.warp/themes && cp ~/.iridescent-isle/terminals/warp/* ~/.warp/themes/`, then **Settings, Appearance, Themes** |
| [tmux](https://github.com/tmux/tmux) | Add `source-file ~/.iridescent-isle/terminals/tmux/iridescent-isle-midnight.conf` to `~/.tmux.conf` |

<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/tmux-bone.png">
  <img src="assets/tmux-midnight.png" alt="tmux in kitty with a diff, a Git log and a file list">
</picture>

## Usage in Neovim

```lua
vim.cmd.colorscheme('iridescent-isle')
```

Pick a variant with `background`. The colors update right away.

```lua
vim.o.background = 'dark' -- Midnight
vim.o.background = 'light' -- Bone
```

Neovim 0.10+ turns on `termguicolors` by itself in terminals that support it. On older versions, set it before loading the theme:

```lua
vim.o.termguicolors = true
```

The same information is available offline in `:help iridescent-isle`.

## Neovim plugins

Screenshots follow your GitHub theme, light or dark.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/nvim-neotest/neotest"><b>neotest</b></a><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/neotest-light.png">
  <img src="assets/neotest-dark.png" alt="neotest summary panel with passed, failed and skipped tests">
</picture>
</td>
<td width="50%" valign="top">
<a href="https://github.com/andythigpen/nvim-coverage"><b>nvim-coverage</b></a><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/coverage-light.png">
  <img src="assets/coverage-dark.png" alt="nvim-coverage signs marking covered and uncovered lines">
</picture>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/OXY2DEV/markview.nvim"><b>markview.nvim</b></a><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/markview-light.png">
  <img src="assets/markview-dark.png" alt="Markdown rendered in the buffer by markview.nvim">
</picture>
</td>
<td width="50%" valign="top">
<a href="https://github.com/rcarriga/nvim-notify"><b>nvim-notify</b></a><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/notify-light.png">
  <img src="assets/notify-dark.png" alt="Error, warning and info notifications from nvim-notify">
</picture>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/nvim-telescope/telescope.nvim"><b>telescope.nvim</b></a><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/telescope-light.png">
  <img src="assets/telescope-dark.png" alt="telescope.nvim search results with a preview">
</picture>
</td>
<td width="50%" valign="top">
<a href="https://github.com/lewis6991/gitsigns.nvim"><b>gitsigns.nvim</b></a><br><br>
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/gitsigns-light.png">
  <img src="assets/gitsigns-dark.png" alt="Side by side diff opened by gitsigns.nvim">
</picture>
</td>
</tr>
</table>

| Support | Plugins |
| --- | --- |
| Dedicated highlights | [neo-tree.nvim](https://github.com/nvim-neo-tree/neo-tree.nvim), [neotest](https://github.com/nvim-neotest/neotest), [nvim-coverage](https://github.com/andythigpen/nvim-coverage), [markview.nvim](https://github.com/OXY2DEV/markview.nvim), [nvim-notify](https://github.com/rcarriga/nvim-notify) |
| Works through standard highlight groups | [telescope.nvim](https://github.com/nvim-telescope/telescope.nvim), [gitsigns.nvim](https://github.com/lewis6991/gitsigns.nvim), [which-key.nvim](https://github.com/folke/which-key.nvim), [lualine.nvim](https://github.com/nvim-lualine/lualine.nvim) with `theme = 'auto'` |

Other plugins that link to Neovim's standard groups pick up the colors too. If one looks wrong, please [open an issue](https://github.com/maroonedai/iridescent-isle.nvim/issues/new).

## Palette

<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/palette-light.png">
  <img src="assets/palette-dark.png" alt="Palette swatches with names and hex values">
</picture>

<details>
<summary>Hex values for both variants</summary>

<br>

| Name | Midnight | Bone |
| --- | --- | --- |
| `bg` | `#0A0A0C` | `#ECE8DF` |
| `surface` | `#141318` | `#E2DDD1` |
| `raised` | `#1F1D26` | `#D8D2C4` |
| `selection` | `#2C2650` | `#DAD4F6` |
| `border` | `#4A4653` | `#ABA496` |
| `fg` | `#ECE8DF` | `#0A0A0C` |
| `muted` | `#A39E94` | `#575249` |
| `faint` | `#6E6A63` | `#857F73` |
| `accent` | `#9D8CFF` | `#5B47D6` |
| `accent_alt` | `#B9AEFF` | `#3B2A9E` |
| `ok` | `#8FCFA3` | `#22613A` |
| `warn` | `#E5BE7D` | `#944A00` |
| `error` | `#F48A94` | `#A31F35` |
| `info` | `#85BCEB` | `#1B5788` |
| `hint` | `#7FCFC6` | `#155F59` |
| `diff_add` | `#14291C` | `#CFE3CC` |
| `diff_change` | `#1B2238` | `#D3DCEB` |
| `diff_delete` | `#341820` | `#F0CFCF` |
| `diff_text` | `#34406B` | `#B3C6E6` |

</details>

## Customization in Neovim

Override any highlight group from a `ColorScheme` autocommand. Register it before you load the theme, and it will also apply each time you switch variant.

```lua
vim.api.nvim_create_autocmd('ColorScheme', {
  pattern = 'iridescent-isle',
  callback = function()
    -- `:highlight` changes only the attributes you name
    vim.cmd.highlight('Normal guibg=NONE') -- transparent background
    vim.cmd.highlight('Comment gui=NONE') -- no italic comments
    -- `nvim_set_hl` replaces the whole group
    vim.api.nvim_set_hl(0, 'WinSeparator', { link = 'NonText' })
  end,
})

vim.cmd.colorscheme('iridescent-isle')
```

Use `:Inspect` (Neovim 0.9+) to see which groups apply under the cursor.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
