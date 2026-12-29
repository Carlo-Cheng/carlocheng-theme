# Adding a tool

1. Create `targets/<tool>/`.
2. Add `target.json`. Use `{}` to write straight into `dist/<tool>/`, or `{ "outDir": "some-folder" }` for a subfolder.
3. Add one template per output file, named `<output name>.tmpl`.
4. Run `node build.mjs` and check the result in the real tool, in both modes.
5. Add a row to the table in the README.

`targets/obsidian/` is a working example.

## Placeholders

| Placeholder | Result |
| --- | --- |
| `{{light.paper}}` | `#f4f2ea` |
| `{{light.paper\|nohash}}` | `f4f2ea` |
| `{{light.paper\|rgb}}` | `244, 242, 234` |
| `{{light.link\|h}}`, `\|s`, `\|l` | `140`, `33%`, `35%` (HSL parts) |
| `{{dark.hues.blue}}` | `#8cb6d4` |
| `{{meta.name}}` | `Carlo-Cheng Lab` |

A misspelled key or filter stops the build with an error. If a tool needs another color format, add a filter in `build.mjs`.

For a tool that takes one file per mode, make two templates: one using `light.*` and one using `dark.*`. Terminals also need 16 ANSI colors; the palette doesn't define those yet, so add them to both modes first.
