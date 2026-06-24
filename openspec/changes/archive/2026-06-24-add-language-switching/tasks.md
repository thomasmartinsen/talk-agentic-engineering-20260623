## 1. Localization foundation

- [x] 1.1 Add a typed frontend localization module that defines the supported languages, English source strings, per-language translation catalogs, and English fallback behavior.
- [x] 1.2 Add helpers to restore and persist the selected language in local storage, validating stored values against the supported language list.
- [x] 1.3 Add client-side translation support for the known weather summary values returned by the current API.

## 2. Frontend language switching

- [x] 2.1 Update `App.tsx` to source visible UI text from the localization layer and apply language changes immediately across the interface.
- [x] 2.2 Add an accessible language flyout in the top-right area of the application shell with English, Danish, Norwegian, Finnish, and Swedish options.
- [x] 2.3 Update `App.css` so the new flyout stays minimal, consistent with existing controls, and responsive within the current header layout.

## 3. Validation

- [x] 3.1 Extend frontend tests to cover default English behavior, saved language restoration, immediate switching, and English fallback for missing translations.
- [x] 3.2 Run focused frontend validation for the change, including lint and build checks.