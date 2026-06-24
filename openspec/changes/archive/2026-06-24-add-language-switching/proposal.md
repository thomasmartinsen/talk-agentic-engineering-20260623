## Why

The frontend currently renders its UI copy directly in the main React component, so users cannot switch the application language without code changes. Adding an in-app language switch now makes the demo more usable for Nordic audiences while establishing a reusable localization structure for future frontend text changes.

## What Changes

- Add a language flyout in the top-right area of the frontend shell with English as the default selection.
- Support English, Danish, Norwegian, Finnish, and Swedish for visible application UI text.
- Update the frontend to apply language changes immediately and persist the selected language across reloads.
- Introduce a reusable localization structure with English fallback behavior for missing translations.
- Add frontend validation coverage for default language selection, switching behavior, persistence, and fallback handling.

## Capabilities

### New Capabilities
- `language-preferences`: Provides application-level UI language selection, persistence, and English fallback behavior for localized frontend copy.

### Modified Capabilities
- None.

## Impact

- Affected code: `src/frontend/src/App.tsx`, `src/frontend/src/App.css`, `src/frontend/src/App.test.tsx`, and new frontend localization support files under `src/frontend/src/`.
- No backend API, Redis, or AppHost contract changes are expected.
- Frontend validation should include automated tests plus focused lint/build checks.