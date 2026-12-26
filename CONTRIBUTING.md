# Contributing

Issues and pull requests are welcome. For color problems, name the editor and variant and include a screenshot. For Neovim, add your `background` value and the output of `:Inspect`.

## Neovim

The theme is `colors/iridescent-isle.lua`. Format Lua with [StyLua](https://github.com/JohnnyMorganz/StyLua) before you open a pull request.

## Every other theme

Requires Node.js 22 or newer.

- `palette.json` holds the colors. The Lua file has its own copy so that Neovim needs no build step. Change both together: the check fails if they differ.
- Each `template.json` assigns palette colors to one program. The terminals reuse the terminal colors in `vscode/template.json`, and `textmate` (Codex and Muse Code) reuses its code colors. `accent/20` means `accent` at 20% opacity, and `accent~20` means 20% `accent` mixed into the background.

```sh
node build.mjs # writes every theme
node check.mjs # fails if the palettes differ or text is below 4.5:1 contrast
node --test cli.test.mjs # checks the npx installer
(cd vscode && npx @vscode/vsce package) # builds and checks, then writes the .vsix
(cd jetbrains && zip -r iridescent-isle.jar META-INF themes) # after a build
```

Commit the built files in `claude-code/themes`, `textmate` and `terminals`, because people install them straight from this repository. CI fails if they are out of date. The VS Code and JetBrains themes are only built for their packages.

To try the Claude Code themes, run `claude --plugin-dir claude-code`.

## Publishing

Raise the version (and add release notes) and merge to `main`: `.github/workflows/publish.yml` publishes to npm, VS Code and JetBrains. The steps below are the manual fallback.

**Claude Code:** raise the version in `claude-code/.claude-plugin/plugin.json` and merge to `main`.


**npx installer:** raise the version in `package.json`, merge to `main`, then run `npm publish`.

**VS Code and JetBrains:** raise the version in `vscode/package.json` and `jetbrains/META-INF/plugin.xml`, add notes to `vscode/CHANGELOG.md` and `<change-notes>`, then package both as above.

**VS Code:** sign in to the [publisher page](https://marketplace.visualstudio.com/manage), create the publisher `maroonedai` if it doesn't exist, and upload the `.vsix`.

**JetBrains:** sign the `.jar`, then upload it from your [Marketplace profile](https://plugins.jetbrains.com/author/me) with **Add new plugin**. IDEs warn people who install an unsigned plugin. Create the key once and keep it out of this repository:

```sh
openssl genpkey -aes-256-cbc -algorithm RSA -pkeyopt rsa_keygen_bits:4096 -out private.pem
openssl req -key private.pem -new -x509 -days 3650 -subj "/CN=marooned.ai" -out chain.crt
```

Sign with the [Marketplace ZIP Signer](https://github.com/JetBrains/marketplace-zip-signer/releases):

```sh
java -jar marketplace-zip-signer-cli.jar sign -in iridescent-isle.jar -out iridescent-isle-signed.jar \
  -cert-file chain.crt -key-file private.pem -key-pass "$KEY_PASSWORD"
```

The icons are `vscode/icon.png` (drawn in `assets/icon.svg`) and `jetbrains/META-INF/pluginIcon.svg`, with `pluginIcon_dark.svg` for dark themes.
