---
name: ui-craft
description: Modern UI/UX craft rules for designing, prototyping, building or auditing any web UI — accessibility, interaction, forms, layout, typography, colour, motion, copy, performance, and the generic "AI look" to avoid. Use when designing screens, writing a UI prototype, building UI from a design, or reviewing/polishing a screen ("design this UI", "make it look good", "audit this page", "polish", "review UX", "thiết kế UI", "check UX").
---

# UI craft

The kit's design bar, distilled from the strongest public design skills (sources at the end). Rules here are written for **product UI inside an existing app** first; greenfield gets its own section.

## Pick the mode first

| Mode | When | Rule |
|------|------|------|
| **Fit** | The project has a design system, tokens or existing screens | Consistency beats novelty. Reuse the neighbor's pattern, components and tokens; invent nothing the product does not already use. Apply this skill's rules *within* that system. |
| **Direction** | Greenfield: no design system, no neighbor, or a marketing/landing page | Commit to a deliberate direction before any pixel: see `references/direction.md`. |
| **Audit** | Reviewing a screen, a diff or screenshots | Walk `references/audit.md`; findings ranked P0–P3. |

## Process (every mode)

1. **Plan in words first**: the user's job on this screen, the primary action, the layout concept in one sentence, then an ASCII wireframe. For Direction also the palette, type pair and the one memorable element.
2. **Self-critique the plan** against the brief and the rules below; rewrite every part that is generic or does not serve the job, and say what changed.
3. **Only then** produce the wireframe/prototype/code.
4. **Cut pass**: remove one decorative thing. Every border, divider, number, badge or icon must carry information.
5. **Check** with `references/audit.md` (P0 and P1 must be zero) before handing over.

## Rules by priority

Details and numbers live in the references; this is the order to apply them.

1. **Accessibility** (critical) — `references/ux-rules.md` § Accessibility.
2. **Interaction & touch** (critical) — § Interaction.
3. **Forms & feedback** (high) — § Forms. Every state designed: empty, loading, error, partial, no permission, success.
4. **Layout & responsive** (high) — § Layout.
5. **Typography & colour** (medium) — § Type and colour; tokens only, never raw values in product code.
6. **Copy** (medium) — § Copy. Words are design.
7. **Motion** (medium) — `references/motion.md`. Purposeful, fast, interruptible, reduced-motion aware.
8. **Performance** (high for lists and data) — § Performance.

## The generic look to avoid

`references/anti-patterns.md`. If a reviewer could guess "an AI made this", it is not done.

## Optional upstream tools

If these are installed, use them as extra input; this skill stays the bar.

- `ui-ux-pro-max` (searchable palettes, font pairs, styles per product type): Direction mode only, to shortlist options — `python3 <its skill dir>/scripts/search.py "<product type>" --design-system`.
- `frontend-design` (Anthropic): Direction mode, for landing/marketing pages.
- `impeccable` (`npx impeccable detect <dir>`): deterministic anti-pattern scan in Audit mode.
- `web-design-guidelines` (Vercel): extra audit pass over UI code.

## Sources

Ideas paraphrased, not copied, from: [anthropics/skills frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (Apache-2.0), [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT), [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) (MIT), [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT). Checked 2026-12-10.
