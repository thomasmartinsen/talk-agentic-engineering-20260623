## Why

The frontend currently relies on CSS variables plus `prefers-color-scheme`, but it does not offer an explicit in-app theme choice. Adding a user-controlled light/dark switch improves usability for users who prefer dark interfaces while preserving light mode as the default experience.

## What Changes

- Add a theme switch in the top-left area of the frontend shell so users can toggle between light and dark mode without leaving the page.
- Default new users to light mode, regardless of system theme, while persisting the user's explicit selection across reloads.
- Refactor theme tokens so major UI surfaces, buttons, navigation links, loading states, and error states remain readable and visually consistent in both themes.
- Add frontend tests that verify default theme selection, immediate visual updates, and persisted theme behavior.

## Capabilities

### New Capabilities
- `theme-preferences`: Provides an application-level light/dark theme toggle with light mode as the default and persisted user preference storage.

### Modified Capabilities
- None.

## Impact

- Affected code: `src/frontend/src/App.tsx`, `src/frontend/src/App.css`, and related frontend test/setup files.
- No backend API or AppHost changes are expected.
- Frontend validation will require lint, build, and automated UI tests.