# Direction (greenfield only)

Use only when there is no design system or neighbor to fit, or for a marketing/landing page. Inside an existing product use Fit mode.

1. **Ground it.** Subject, audience, the user's primary job. If the brief does not say, propose one and confirm. Take cues from the domain's own materials and vocabulary (a legal tool looks like documents and stamps, not a crypto dashboard).
2. **Write the direction** before any layout:
   - Palette: 4–6 named colours with roles (background, surface, text, muted, primary, danger) and checked contrast pairs.
   - Type: one family, or two with clearly different roles; a scale (e.g. 1.2–1.25 ratio) and weights.
   - Spacing: a 4/8-based scale; radius and shadow scale (few steps).
   - Layout concept in one sentence + ASCII wireframe; alignment axis.
   - The one memorable element; everything else quiet.
3. **Critique it** against `anti-patterns.md` and the brief; replace every generic choice and say what changed.
4. **Turn it into tokens** (CSS variables or the stack's theme file) before building screens, so the result can become the product's design system. Name tokens by role, not value (`--color-danger`, not `--red-500` at use sites).
5. **Build to the quality floor**: `ux-rules.md` in full, responsive, visible focus, reduced motion.

If `ui-ux-pro-max` is installed, its `--design-system` search may shortlist palettes and font pairs for the product type; choose and justify, do not paste.
