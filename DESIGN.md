# Budget Buddy — DESIGN.md

Apple design system (primary) applied to a functional finance dashboard.
Supports `ui-ux-pro-max` (60-30-10, four interactive states) and `hallmark`
(no gradients, no card-in-card, no pill overload).

## Identity

Quiet chrome, one accent, content first. This is a ledger, not a landing page:
numbers get the weight, surfaces stay flat, and the only color that means
"click me" is Action Blue.

## Tokens

### Color (60-30-10)

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| 60% base canvas | parchment | `#f5f5f7` | page background |
| 60% base canvas | white | `#ffffff` | utility cards, tiles |
| 30% structure | hairline | `#e0e0e0` | card borders, dividers |
| 30% structure | ink muted | `#6e6e73` | labels, secondary copy |
| 30% structure | ink | `#1d1d1f` | headings, balances |
| 10% accent | action blue | `#0066cc` | primary buttons, links, active nav |
| 10% accent | focus blue | `#0071e3` | focus rings only |
| status | cash green | `#248a3d` | Cash on Hand amounts |
| status | alert red | `#d70015` | destructive actions, over-budget |
| dark tile | near-black | `#1d1d1f` / `#272729` | landing bands |

No gradients anywhere. No second accent. Status colors are data, not decoration.

### Typography

- Family: `"SF Pro Text", "SF Pro Display", -apple-system, BlinkMacSystemFont,
  "Inter", "Helvetica Neue", Arial, sans-serif`.
- Body 17px / 400 / 1.47 — the ledger reading pace.
- Card titles 17px / 600; page titles 34→40px / 600 with `-0.02em` tracking;
  hero 56px / 600 with `-0.03em` tracking.
- Numeric values: `font-variant-numeric: tabular-nums`.
- Weight ladder 400 / 600 only; 500 deliberately unused.

### Shape & elevation

- `18px` utility cards, `11px` inputs, full pill for CTAs and chips,
  `8px` compact utility buttons, `0` full-bleed tiles.
- **No box shadows on chrome.** Cards use a 1px hairline. Elevation only for
  the mobile drawer (backdrop blur + one soft shadow).

### Spacing

8px base: 8 / 12 / 16 / 24 / 32 / 48 / 80. Page gutters 16px (phone) → 32px
(desktop), content max 1200px.

## Components

- **Primary button** — Action Blue pill, white text, `active:scale-[0.95]`,
  `focus-visible` 2px focus-blue ring.
- **Secondary button** — pearl `#fafafc`, ink text, hairline ring, pill.
- **Destructive** — alert red, used only for clear/reset/delete.
- **Card** — white, 1px hairline, radius 18, padding 20–24.
- **Input / Select** — 44px tall, white, hairline border, 11px radius, focus
  swaps border to Action Blue + 2px ring.
- **Sidebar** — parchment rail, hairline divider, 44px nav targets, active item
  in Action Blue on pearl.
- **Mobile bar** — frosted parchment (`blur(20px) saturate(180%)`), 56px.
- **Chat** — separate card anchored bottom-right; keep it quiet, no gradients.

## Motion

- `transition-colors` / `transition-transform` only, 150ms, `ease-out`.
- Press = `scale(0.95)` (buttons) / `scale(0.98)` (rows).
- Drawer: 200ms slide; backdrop 150ms fade.

## Accessibility gate

- Every interactive element: rest / hover / active / focus-visible.
- 44×44px minimum touch target.
- `overflow-x: clip` on `html, body`; sticky nav preserved.
- Contrast: ink on white 16.4:1; muted `#6e6e73` on white 4.6:1.

## Banned

Purple/indigo gradients, glowing blobs, bento grids, tracked-caps pills above
every heading, card-in-card nesting, `transition: all`, shadows on cards.
