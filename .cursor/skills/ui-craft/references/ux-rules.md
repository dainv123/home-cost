# UX rules

Numbers are floors, not targets. A project rule or design system that is stricter wins.

## Accessibility

- Contrast: 4.5:1 body text, 3:1 large text (≥24px or ≥18.66px bold) and UI parts (borders of inputs, focus rings, chart marks). Take colours from tokens; check new pairs.
- Never colour alone for meaning: pair with icon, text or shape (status, errors, chart series).
- Visible focus on every interactive element via `:focus-visible`, 2–3px, contrasting; sticky headers/footers must not cover the focused element.
- Native elements before ARIA: `<button>` for actions, `<a href>` for navigation, `<label for>` for inputs. Icon-only buttons get an accessible name.
- One `h1`, headings in order; landmarks (`header`, `nav`, `main`); skip link on full pages.
- Dialogs: focus moves in on open, is trapped, returns to the trigger on close; Esc closes.
- Toasts and inline validation announce via a polite live region.
- Every drag, swipe or hover-only action has a click and keyboard alternative.
- Respect `prefers-reduced-motion` and user zoom; never disable zoom or paste.

## Interaction

- Hit target ≥24×24px on desktop, ≥44×44px on touch, ≥8px between targets.
- Feedback within 100ms of a click (pressed state, spinner, optimistic change).
- Loading: show a spinner/skeleton only after ~150–300ms, keep it ≥300ms once shown (no flicker). Skeletons mirror the final layout. Operations >1s show progress; >10s let the user leave and come back.
- Destructive action: confirm with the object's name in the dialog, or offer undo (undo is better for frequent actions).
- Labels say the outcome: "Delete invoice", "Save changes" — not "OK", "Submit", "Continue". An action that opens a further step ends with "…".
- Preserve user work: warn before leaving with unsaved changes; keep form input after an error.
- Keyboard: Enter submits a single-field form, Ctrl/Cmd+Enter submits a textarea, Esc closes the top overlay, Tab order follows the visual order.
- Hover effects only where hover exists: `@media (hover: hover) and (pointer: fine)`.

## Forms

- Label above or beside every field; a placeholder is an example, never the label.
- Validate on blur or submit, not per keystroke; clear an error as soon as it is fixed.
- Error beside the field, saying what is wrong and how to fix it; on submit, focus the first error (and show a summary on long forms).
- Keep submit enabled until submission starts; then disable it and show progress to prevent double submit.
- Mark optional fields (or required ones, whichever is rarer) consistently.
- Right input types: `type`, `inputmode`, `autocomplete`, `name`; no spellcheck on e-mails and codes; trim values.
- Mobile inputs ≥16px font (stops iOS zoom), ≥44px high.

## Layout

- Pick the layout the closest neighbor uses for the same job; alignment and spacing from the spacing scale (4/8-based) only.
- One primary action per view, visually dominant; secondary actions quieter; destructive actions separated.
- Group by proximity and alignment before borders or cards. No card inside a card.
- Line length 45–75 characters for prose (35–60 on mobile).
- Responsive only when the product is: common breakpoints 375 / 768 / 1024 / 1440; no horizontal scroll at 320px; tables become stacked rows or scroll in their own container.
- Nested radius: child radius ≤ parent radius minus the padding between them.
- Long content: long names truncate with a tooltip or wrap deliberately; numbers in tables use tabular figures and align right.
- Empty states invite the next action (what it is, why it's empty, the button to fill it), never a bare "No data". When the control that fills it is already visible right above, point to it in the text instead of repeating the button.

## Type and colour

- Use the product's type scale; body ≥14px in dense product UI, ≥16px on content pages and mobile; line-height 1.4–1.6 body, tighter for headings.
- Weight for hierarchy, not size alone: 600–700 headings, 400 body; at most 3 sizes per view section.
- Sentence case for UI text unless the product uses Title Case consistently. No all-caps paragraphs.
- Semantic colours (success, warning, danger, info) from tokens, with a text/icon partner. Brand colour for the primary action and focus, not decoration.
- Dark mode, if the product has it: tokens per theme, `color-scheme` set, borders and shadows tinted toward the background, hover/focus more contrast than rest.

## Copy

- Plain words the user uses; one term per concept across the product (grep the locale files before naming something).
- Errors: what happened + how to fix it, no blame, no codes alone.
- Numbers as numerals, units with a non-breaking space ("10 MB"), consistent decimals for money.
- Dates and numbers formatted by the locale utilities the project already has.
- Confirmations repeat the object and consequence: "Delete 3 documents? This cannot be undone."

## Performance

- Lists over ~50–100 rows: paginate or virtualize. Search/filter inputs debounce.
- Reserve space for images and async content (no layout shift; CLS < 0.1).
- Optimistic UI for fast, reversible actions; mutations should feel done in <500ms.
- Animate only `transform` and `opacity`.
