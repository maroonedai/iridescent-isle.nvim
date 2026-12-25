<h1 align="center">
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png">
  <img src="assets/banner-dark.png" alt="Iridescent Isle: a dark and light colorscheme for Neovim">
</picture>
</h1>

<p align="center">
  <a href="https://github.com/maroonedai/iridescent-isle.nvim/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/maroonedai/iridescent-isle.nvim/ci.yml?branch=main&style=flat-square&labelColor=141318&label=ci" alt="CI status"></a>
  <a href="https://neovim.io"><img src="https://img.shields.io/badge/Neovim-0.8%2B-8FCFA3?style=flat-square&labelColor=141318&logo=neovim&logoColor=8FCFA3" alt="Neovim 0.8 or newer"></a>
  <a href="https://github.com/maroonedai/iridescent-isle.nvim/stargazers"><img src="https://img.shields.io/github/stars/maroonedai/iridescent-isle.nvim?style=flat-square&labelColor=141318&color=9D8CFF" alt="GitHub stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/maroonedai/iridescent-isle.nvim?style=flat-square&labelColor=141318&color=85BCEB" alt="License"></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#plugins">Plugins</a> ·
  <a href="#palette">Palette</a> ·
  <a href="#customization">Customization</a>
</p>

Iridescent Isle is built on the [marooned.ai](https://www.marooned.ai) palette: violet accents over near-black **Midnight** or warm **Bone**.

### Midnight

<img src="assets/preview-dark.png" alt="Python code in Neovim with the dark variant, showing neo-tree, gitsigns, diagnostics and lualine">

### Bone

<img src="assets/preview-light.png" alt="Python code in Neovim with the light variant, showing neo-tree, gitsigns, diagnostics and lualine">

## Features

- **Two variants, one name.** The theme follows `background`, so switching between dark and light is a single option.
- **Readable in both.** Every text and syntax color has a contrast ratio of at least 4.5:1 against the editor background. Only line numbers and other non-text are fainter.
- **Covers the whole editor.** Treesitter, LSP semantic tokens, diagnostics, diffs, spelling and the built-in terminal.
- **Nothing to configure.** One Lua file with no dependencies and no `setup()` call.

## Installation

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

## Usage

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

## Plugins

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

## Customization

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

Issues and pull requests are welcome. For color problems, include a screenshot, your `background` value and the output of `:Inspect`. Format Lua with [StyLua](https://github.com/JohnnyMorganz/StyLua) before you open a pull request.

## License

[MIT](LICENSE)
