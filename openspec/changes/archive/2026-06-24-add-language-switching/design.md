## Context

The current frontend is a single React view in `src/frontend/src/App.tsx` that keeps most visible UI text inline in the component. The app already persists presentation preferences for temperature units and theme through `localStorage`, and the header toolbar currently hosts the theme switch in the top area of the page. The weather API remains unchanged and returns forecast summaries as one of a small fixed set of English strings, so a frontend-only language feature must localize both application-owned labels and those known summary values without introducing backend or contract changes.

## Goals / Non-Goals

**Goals:**
- Add an accessible language flyout in the top-right area of the frontend shell.
- Keep English as the default language when no saved preference exists.
- Support English, Danish, Norwegian, Finnish, and Swedish for visible UI text controlled by the frontend.
- Apply language changes immediately and persist the selected language across reloads.
- Provide English fallback behavior for missing translations so partial locale additions remain safe.
- Keep the solution compatible with the current React and CSS architecture and easy to extend with more languages later.

**Non-Goals:**
- No backend, AppHost, or API contract changes.
- No third-party i18n framework or global state library.
- No visual redesign beyond a minimal flyout that matches the existing shell and control styling.
- No automatic browser-language detection in this change.

## Decisions

### Use application-managed language state with local storage persistence
The app will add a language preference state initialized from `localStorage`, following the same pattern already used for theme and temperature preferences. English will be the default when no saved value exists, and a small typed helper will validate stored values against the supported language list before using them.

Alternative considered: using browser locale detection as the initial source of truth. Rejected because the requirement explicitly keeps English as the default and the existing app already favors deterministic in-app preferences over implicit environment behavior.

### Extract visible UI copy into a typed localization catalog with English as the source locale
Visible application strings will move out of `App.tsx` into a typed translations module keyed by stable message identifiers. English will define the full message shape, and each additional locale will implement the same shape with a merge-or-lookup path that falls back to the English value when a key is missing.

Alternative considered: leaving strings inline and branching on language inside the component. Rejected because it scales poorly, makes fallback handling error-prone, and does not create a reusable structure for future languages.

### Localize current backend summary values in the frontend through known summary keys
Because the current API returns forecast summaries as a fixed set of English strings, the frontend can translate those values by mapping the incoming summary text to a stable summary key and then rendering the localized label from the same catalog used for UI strings. Unknown summary values will fall back to the raw backend string or the English catalog value to avoid blank content.

Alternative considered: extending the API to return localized text or summary codes. Rejected for this change because the request is explicitly frontend-focused and the current backend contract is sufficient to support client-side translation.

### Implement the language selector as a lightweight flyout aligned with the existing shell controls
The new control should live in the top-right area of the header shell and use semantic button and menu patterns that remain keyboard accessible. Styling will stay minimal by reusing the existing control tokens and surface styles so the selector reads as part of the current toolbar rather than a new design system element.

Alternative considered: using a full modal or a persistent inline segmented control. Rejected because the requirement asks for a flyout and the existing header already contains compact controls better served by a small anchored menu.

### Validate behavior with frontend tests focused on language preference and fallback flows
Frontend tests should cover default English behavior, restoring a saved language, immediate UI updates after selection, persisting the new value, and falling back to English when a locale is incomplete or an unknown stored value is encountered. This keeps the regression surface narrow and aligned with the behavior most likely to break during future copy or locale additions.

Alternative considered: relying on manual verification only. Rejected because persistence and fallback behavior are easy to automate and important to preserve.

## Risks / Trade-offs

- [Locale catalogs drift out of sync as new strings are added] -> Use TypeScript typing that derives non-English locale shapes from the English source catalog so missing keys are visible during implementation and tests can verify runtime fallback.
- [A custom flyout can introduce keyboard or focus regressions] -> Use semantic button/menu markup and keep interaction behavior simple, with clear labels and visible focus states.
- [Unexpected backend summary text bypasses translation] -> Map the known summary set explicitly and fall back to the original summary text or English label rather than failing closed.
- [Top-right placement conflicts with the existing header layout on smaller screens] -> Adjust the header toolbar layout so left and right control groups can wrap cleanly without disturbing the centered branding block.