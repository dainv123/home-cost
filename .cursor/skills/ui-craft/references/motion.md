# Motion

Motion explains a change (where something came from, what it became). If it explains nothing, remove it.

## When

- Yes: a response to the user's own action (open, expand, confirm, reorder, press), and at most one orchestrated moment per page.
- No: fade-and-slide on every section, hover animations on every card, motion on keyboard-repeated actions (arrow navigation, shortcuts), anything the user sees 100 times a day that takes longer than ~150ms.

## Durations

| What | Duration |
|------|----------|
| Press / immediate feedback | 100–160ms |
| Tooltip, small popover | 125–200ms |
| Dropdown, menu, routine state change | 150–250ms |
| Modal, drawer, sheet, layout change | 200–400ms (≤500ms) |
| Focal entrance (once) | 400–700ms |

Exits run at ~60–75% of the entrance. Stagger list items 30–50ms, cap the total.

## Easing

- Enter / UI default: strong ease-out, e.g. `cubic-bezier(0.23, 1, 0.32, 1)`.
- Move on screen: ease-in-out, e.g. `cubic-bezier(0.77, 0, 0.175, 1)`.
- Drawer/sheet: `cubic-bezier(0.32, 0.72, 0, 1)`.
- Never plain `ease-in` for UI (feels sluggish); no bounce/elastic by reflex.
- Use the project's motion tokens when it has them.

## Craft

- Only `transform` and `opacity`; never `transition: all`.
- Enter from `scale(0.95)` + `opacity: 0`, never `scale(0)`.
- `transform-origin` where the motion starts (a popover grows from its trigger; modals may stay centred).
- Press: `scale(0.97)` on `:active`.
- Hover never moves the hovered element itself (it shifts the click target).
- Interruptible: a second click mid-animation reverses smoothly (CSS transitions, not keyframes, for state).
- Prefer CSS → Web Animations API → a JS library, in that order.
- `prefers-reduced-motion`: fewer and gentler (crossfade instead of movement), not necessarily none.
