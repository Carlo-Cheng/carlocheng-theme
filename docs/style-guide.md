# Style guide

The colors live in [`palette/carlo-cheng-lab.json`](../palette/carlo-cheng-lab.json). `light` and `dark` have the same keys, so one template covers both. The light mode follows the site's `global.css`. The site has no dark mode, so `dark` was designed for this project.

## Color roles

| Key | Use it for |
| --- | --- |
| `paper` | Main editor or page background |
| `paperDeep` | Sidebars, title bar, tab strip, status bar |
| `card` | Raised surfaces: code blocks, quotes, inputs, popups |
| `ink` | Body text |
| `inkSoft` | Secondary text and comments (in light mode, darker than the site's `#6d7a6f` so small text reads better) |
| `inkFaint` | Disabled or decorative text, line numbers |
| `link` | Links, primary buttons, cursor |
| `accent` | Hover state of `link`, inline code text |
| `green` | List markers, focus borders |
| `sage` | Checkbox borders, chessboard pattern, diagram lines |
| `olive` | Link underlines, quote bar, selection (translucent), hover tint |
| `oliveSoft` | Hovered pills, inline code background |
| `rule` | Borders and dividers |
| `markBg`, `markText` | Highlight and active item |
| `tableHeadBg`, `tableHeadText` | Table header row |
| `shadow` | Base color for drop shadows |
| `ramp05`–`ramp70` | In-between neutrals, for tools that want a full gray scale |
| `hues.*` | Syntax highlighting, diagnostics, callouts |

## Syntax highlighting

Use the same mapping in every editor so code looks alike everywhere.

| Token | Color |
| --- | --- |
| Comment, punctuation | `inkSoft` |
| Keyword | `hues.pink` |
| String | `hues.green` |
| Function | `hues.blue` |
| Number, constant, important | `hues.orange` |
| Property | `hues.cyan` |
| Tag, operator | `hues.red` |
| Plain text | `ink` |

## Shape and type

Apply these where the tool allows it.

- **Headings and quotes:** Charter, then Cambria, Georgia, serif.
- **Body and interface:** Inter, then the system sans-serif.
- **Code:** `ui-monospace`, SF Mono, Menlo, Consolas.
- **Corners:** rounded; about 16px on cards, fully round on tags, pills and buttons.
- **Shadows:** soft and wide (`0 10px 30px`, 12% in light, 40% in dark).
- **Signature details:** chessboard strip under headers, pill highlight, olive link underline.
- **No pure black or white.**
