## Context

The frontend is a single React view styled through shared CSS custom properties in `src/frontend/src/App.css`. Today the stylesheet defines a dark palette at `:root` and swaps to a light palette through `@media (prefers-color-scheme: light)`, which means the browser or OS decides the theme and the application cannot persist an explicit user choice. The requested change introduces an application-level light/dark preference while keeping the current styling approach and avoiding duplicated theme-specific component styles.

## Goals / Non-Goals

**Goals:**
- Add an accessible theme switch in the top-left area of the UI shell.
- Make light mode the default for users without a saved preference.
- Persist explicit user theme choice across reloads.
- Update shared theme tokens so major surfaces remain readable and visually consistent in both modes.
- Validate the behavior with frontend automated tests plus lint/build.

**Non-Goals:**
- No backend, API, or AppHost changes.
- No additional theming library, state library, or CSS framework.
- No attempt to support more than two themes.
- No redesign of the existing page layout beyond the switch placement and theme token updates needed for contrast.

## Decisions

### Use application-managed theme state with local storage persistence
The frontend will store the selected theme in React state and initialize that state from `localStorage` using a small helper similar to the existing temperature-unit preference flow. Light mode will be used when no saved preference exists, which satisfies the requirement that new users default to light mode regardless of system preference.

Alternative considered: continue relying on `prefers-color-scheme` and add only cosmetic overrides. Rejected because it does not guarantee light mode as the default and cannot reliably preserve an explicit user selection.

### Drive theme through a root-level attribute and shared CSS variables
The app container or document root will expose the active theme through a stable attribute such as `data-theme="light"` or `data-theme="dark"`. CSS variables will be reorganized so light values become the default token set and dark values are applied through the theme attribute selector. This keeps the implementation consistent with the current styling approach and avoids duplicating selectors for each component.

Alternative considered: toggling large theme-specific class lists on individual elements. Rejected because it spreads theme logic through the component tree and increases maintenance cost.

### Treat contrast-sensitive elements as token consumers rather than exceptions
Buttons, navigation links, text-heavy areas, cards, error states, and loading skeletons will consume shared tokens for text, background, border, focus, and hover states. This reduces the risk of one-off hard-coded colors becoming unreadable in one theme.

Alternative considered: only updating the page background and card background. Rejected because acceptance criteria explicitly call out readability across major UI elements.

### Validate with behavior-focused frontend tests
Automated tests will verify that light mode is the default, a saved dark preference is respected, toggling updates the UI state immediately, and the preference is persisted after interaction. Visual contrast will still rely on code review and browser verification, but the key behavioral contract will be test-covered.

Alternative considered: documenting manual-only validation. Rejected because persisted preference behavior is easy to regress and straightforward to automate.

## Risks / Trade-offs

- [Theme token gaps leave some controls with poor contrast] → Audit existing hard-coded colors and move them behind shared tokens before final validation.
- [Switch placement conflicts with existing header alignment on smaller screens] → Add responsive layout rules so the switch can wrap without overlapping the title or actions.
- [Local storage access causes issues in tests or constrained browsers] → Keep initialization logic small and deterministic, and cover it with frontend tests using the existing browser-like environment.
- [Changing default tokens alters the current visual feel more than intended] → Preserve the existing light palette where possible and scope dark-mode changes to token definitions rather than structural layout changes.