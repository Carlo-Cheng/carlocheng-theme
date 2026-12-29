# Carlo-Cheng Lab Theme

The look of [carlocheng.com](https://carlocheng.com/) (cream paper, forest green, sage and olive) for editors and apps, in light and dark.

| Tool | Output | Status |
| --- | --- | --- |
| Obsidian | `dist/obsidian/Carlo-Cheng Lab/` | Ready |

## Screenshots

| Light | Dark |
| --- | --- |
| ![Obsidian with the theme in light mode](docs/screenshots/obsidian-light.png) | ![Obsidian with the theme in dark mode](docs/screenshots/obsidian-dark.png) |

## Layout

```
palette/    colors, the single source of truth
targets/    one folder of templates per tool
dist/       generated themes (don't edit by hand)
docs/       style rules and how to add a tool
build.mjs   renders targets/ with palette/ into dist/
```

## Build

```sh
node build.mjs
```

This clears and regenerates `dist/`. Any recent Node works; there is nothing to install.

## Install in Obsidian

Copy `dist/obsidian/Carlo-Cheng Lab` into `<vault>/.obsidian/themes/`, then pick it under Settings → Appearance → Themes.

## Extend

- Change a color: edit `palette/carlo-cheng-lab.json` and rebuild.
- Add a tool: see [docs/adding-a-target.md](docs/adding-a-target.md).
- Make a variant: see [docs/style-guide.md](docs/style-guide.md) for what each color is for.
