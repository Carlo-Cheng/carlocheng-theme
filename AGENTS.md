# AGENTS.md

Source of truth for anyone, human or agent, working in this repo.

## Project

Carlo-Cheng Lab brings the look of [carlocheng.com](https://carlocheng.com/) (cream paper, forest green, sage and olive) to editors and apps, in light and dark. One shared palette is rendered into per-tool themes. Obsidian is the only target so far.

```
palette/carlo-cheng-lab.json   colors and theme metadata
targets/<tool>/                target.json + *.tmpl templates
build.mjs                      renders targets/ with the palette into dist/
dist/<tool>/                   generated themes
docs/style-guide.md            what each color role is for, syntax mapping, shape and type
docs/adding-a-target.md        placeholder syntax and steps for a new tool
```

## Commands

```sh
node build.mjs
```

There are no dependencies, `package.json`, tests or linter. To verify a change, run the build, read the output in `dist/`, and check the theme in the real tool in **both** light and dark mode. If you can't open the tool, say the visual check was not done.

## Rules

- **Never edit `dist/` by hand.** The build deletes the whole folder and regenerates it. Change `targets/` or `palette/`, then rebuild.
- **`dist/` is committed** so the theme can be installed without building. Rebuild and commit it together with the source change.
- **Colors come from the palette.** Use `{{...}}` placeholders in templates, not literal hex values.
- **`light` and `dark` have identical keys.** Add or rename a key in both.
- **Follow `docs/style-guide.md`** for color roles and syntax highlighting, so every tool looks alike. No pure black or white.
- **Keep the build dependency-free** (Node built-ins only).

## Build behavior

- Placeholders are `{{path.to.key}}` or `{{path.to.key|filter}}`. Filters are `hex` (default), `nohash`, `rgb`, and `h`, `s`, `l` (HSL parts). All but `hex` expect six-digit `#rrggbb` values.
- An unknown key or filter stops the build. This happens after `dist/` has been cleared, so `dist/` is left incomplete until the next successful build.
- Every folder in `targets/` is built. `target.json` is rendered too and may set `outDir`. Only `.tmpl` files directly inside the target folder are used.
- The palette path is hard-coded in `build.mjs`. A second palette (variant) needs a change there.

## Gotchas

- The site has no dark mode. `dark` was designed for this project, while `light` follows the site's `global.css`.
- The palette has no 16 ANSI colors. Add them to both modes before writing a terminal target.
- The theme version is `meta.version` in the palette. It flows into the Obsidian manifest.

## Docs to keep current

When adding a target, add its row to the table in `README.md`. When changing what a color is used for, update `docs/style-guide.md`.
