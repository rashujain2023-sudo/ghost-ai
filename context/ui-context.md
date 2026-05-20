# UI Context

## Theme

Dark only. No light mode. The visual language is a dark technical workspace —
near-black backgrounds, layered surfaces, and vivid accent colors for interactive
elements. All colors are defined as CSS custom properties in globals.css and mapped
to Tailwind tokens via `@theme inline`. Components must use these tokens — no
hardcoded hex values or raw Tailwind color classes like `zinc-*`.

## Colors

| Role             | CSS Variable         | Value   |
| ---------------- | -------------------- | ------- |
| Page background  | `--bg-base`          | #080809 |
| Surface          | `--bg-surface`       | #111118 |
| Elevated         | `--bg-elevated`      | #1a1a28 |
| Overlay          | `--bg-overlay`       | #22223a |
| Primary text     | `--text-primary`     | #f0f0ff |
| Secondary text   | `--text-secondary`   | #9898c8 |
| Muted text       | `--text-muted`       | #5a5a8a |
| Primary accent   | `--accent-primary`   | #7c7ce8 |
| Secondary accent | `--accent-secondary` | #a78bfa |
| Cyan accent      | `--accent-cyan`      | #4ee1c0 |
| Rose accent      | `--accent-rose`      | #f472b6 |
| Amber accent     | `--accent-amber`     | #fbbf24 |
| Border default   | `--border-default`   | #2a2a4a |
| Border accent    | `--border-accent`    | #4a4a8a |
| Error            | `--state-error`      | #f87171 |
| Success          | `--state-success`    | #34d399 |
| Warning          | `--state-warning`    | #fbbf24 |
| Info             | `--state-info`       | #60a5fa |

## Typography

| Role      | Font           | Variable      |
| --------- | -------------- | ------------- |
| UI text   | Syne           | `--font-sans` |
| Code/mono | JetBrains Mono | `--font-mono` |

## Border Radius

| Context           | Class          | Value  |
| ----------------- | -------------- | ------ |
| Inline / small UI | `rounded-sm`   | 4px    |
| Cards / panels    | `rounded-md`   | 8px    |
| Modals / overlays | `rounded-lg`   | 12px   |
| Pills / badges    | `rounded-full` | 9999px |

## Component Library

shadcn/ui on top of Tailwind. Components live in `components/ui/`. Use the CLI to
add new components rather than writing from scratch. All components consume the CSS
variables above — never raw Tailwind color utilities.

## Layout Patterns

- **Editor**: Full-viewport split with left sidebar (240px), center canvas (flex-1), right sidebar (280px)
- **Sidebars**: Fixed width with `border-right: 1px solid var(--border-default)` separator
- **Modals**: Centered overlay with `backdrop-blur-sm`, background `var(--bg-overlay)`, radius `rounded-lg`
- **Navbar**: Top bar (48px height) with `border-bottom: 1px solid var(--border-default)`
- **Cards**: `background: var(--bg-surface)`, `border: 1px solid var(--border-default)`, `border-radius: 8px`

## Icons

Lucide React. Stroke-based icons only.

- `h-4 w-4` — inline / label icons
- `h-5 w-5` — button icons
- `h-6 w-6` — section / feature icons
- Stroke color inherits from parent; use `text-[--text-secondary]` for decorative icons.
