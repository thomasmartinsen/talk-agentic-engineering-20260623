## 1. Theme state and UI controls

- [x] 1.1 Add frontend theme state initialization with light mode as the default when no saved preference exists.
- [x] 1.2 Persist explicit theme changes to local storage and restore them on reload.
- [x] 1.3 Add an accessible light/dark theme switch in the top-left area of the application shell.

## 2. Theme styling

- [x] 2.1 Reorganize shared CSS variables so light theme tokens are the default and dark theme tokens are applied through a theme selector.
- [x] 2.2 Update major UI elements, including cards, buttons, navigation links, loading states, error states, and text-heavy areas, to consume shared theme tokens consistently.
- [x] 2.3 Add responsive layout adjustments so the new top-left theme switch remains usable without disrupting the existing header layout.

## 3. Validation and documentation

- [x] 3.1 Add or update frontend automated tests to cover default light mode, restored saved preference, immediate theme switching, and persisted selection.
- [x] 3.2 Run frontend lint, test, and build validation for the dark mode change.
- [x] 3.3 Update relevant documentation references to note the new theme switch, the default light theme, and persisted user preference behavior.