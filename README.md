# iridescent-isle.nvim

A dark and light Neovim colorscheme built on the marooned.ai palette: dark on Midnight, light on Bone.

## Install

With [lazy.nvim](https://github.com/folke/lazy.nvim):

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

The theme follows `background`. Switch variant with `:set background=light` or `:set background=dark`.

Needs `termguicolors`, which Neovim 0.10+ turns on by itself in terminals that support it.

## License

See [LICENSE](LICENSE).
