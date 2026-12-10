---
name: frontend-app
description: Modern frontend application rules for building, fixing or reviewing app code in Vue 3, React/Next, Svelte or Angular with TypeScript — components, state, data fetching, forms, routing, i18n, accessibility and performance in code. Use when implementing or reviewing frontend features, components, composables/hooks, stores or API integration ("build this screen", "add a component", "FE", "frontend review").
---

# Frontend app

The project's framework, libraries and layout win: detect them from `package.json` and the neighbor feature, and mirror them. Never add a second state library, fetch layer, form library, UI kit or CSS approach. For look and UX use `ui-craft`; this skill is how the code is built.

## Detect first

Framework and version (`vue`, `react`/`next`, `svelte`, `@angular/core`), router, state (`pinia`, `zustand`, `redux`, signals), data fetching (`@tanstack/*-query`, SWR, a generated client + composable/hook), forms (`vee-validate`, `react-hook-form`, `zod`), UI kit and design-system folder, styling (scss modules, Tailwind, CSS-in-JS), i18n (`vue-i18n`, `i18next`, `next-intl`), test runner (`vitest`/`jest` + Testing Library, Playwright).

## Components

- One job per component; split when it mixes data loading, business rules and presentation (container → presentational) or passes ~250 lines. No tiny pass-through child.
- Props in, events/callbacks out; no reaching into a child's internals or a parent's state. Typed props with defaults that keep current behaviour when extending a shared component.
- Templates/JSX read names only: derived values in computed/`useMemo`-free plain derivations, handlers named `handle<Action>`.
- Keys on lists are stable ids, never the index for reorderable data.
- Design-system components before raw elements or a library control.

## State

- Server state (fetched data) lives in the fetch layer/cache, not copied into a store. UI state stays local; lift only as far as the nearest common owner. A global store only for state shared across routes.
- Derive, do not duplicate: no state that can be computed from other state or props; no effect/watch that only syncs one state into another.
- URL holds shareable state (filters, tab, page) via the router.

## Data fetching

- Through the project's API layer/generated client, never raw `fetch` in a component.
- Every request has loading, error and empty handling the design names; errors go through the project's error handler; business-case messages shown by the UI.
- Cancel or ignore stale responses (query keys, `AbortController`); debounce search; no request waterfalls the API lets you avoid.
- Mutations: disable the trigger in flight, invalidate/update the affected cache, optimistic only when reversible.

## Forms

- Schema validation with the project's validator, shared with the API types where possible. Validate on blur/submit; errors per field; focus first error; keep input on failure.
- Submit sends exactly the contract fields; trim strings; dates in the contract's format via the project's date utils.

## Effects and lifecycle

- Effects only for synchronising with something outside the framework (subscriptions, DOM APIs, timers); always cleaned up. Data loading uses the fetch layer, not ad-hoc effects.
- No floating promises; handle rejection.

## Routing and i18n

- Routes, names and params from the project's route constants/builders; links as real links.
- Every user-facing string through i18n in all locales; keys in the project's style; numbers/dates via locale formatters. No string concatenation for sentences (use interpolation).

## Accessibility in code

Semantic elements first; labels bound to inputs; focus managed on open/close of overlays and after route change; `aria-live` for async messages; no click handlers on non-interactive elements.

## Performance

Lazy-load routes and heavy components; virtualize long lists; memoize only measured hot paths; images with dimensions; no heavy work in render/computed that runs on every keystroke.

## Security

No user data through `v-html`/`dangerouslySetInnerHTML`; no tokens in localStorage when the project uses cookies; no personal data in URLs, logs or analytics.

## Tests

Use `testing`. Component tests through Testing Library behaviour (what the user sees and clicks), not implementation details; a composable/hook/util tested directly.
