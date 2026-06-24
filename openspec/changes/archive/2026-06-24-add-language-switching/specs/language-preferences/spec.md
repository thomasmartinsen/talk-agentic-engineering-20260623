## ADDED Requirements

### Requirement: Users can choose the application language from a flyout
The frontend SHALL provide an in-app language flyout in the top-right area of the main interface that allows users to select English, Danish, Norwegian, Finnish, or Swedish.

#### Scenario: Language flyout is available
- **WHEN** the main application view is rendered
- **THEN** the user can find a language flyout in the top-right area of the interface

#### Scenario: Supported languages are presented
- **WHEN** the user opens the language flyout
- **THEN** the flyout presents English, Danish, Norwegian, Finnish, and Swedish as selectable options

#### Scenario: Language changes immediately
- **WHEN** the user selects a different language from the flyout
- **THEN** the visible UI text controlled by the frontend updates immediately without a page reload

### Requirement: English is the default application language
The frontend SHALL default to English for users who do not already have a saved language preference.

#### Scenario: New user sees English by default
- **WHEN** the application loads and no saved language preference exists
- **THEN** the interface uses English text

### Requirement: Language preference is persisted across reloads
The frontend SHALL persist an explicit language selection and restore it on subsequent page loads.

#### Scenario: Saved language is restored
- **WHEN** the user previously selected Danish, Norwegian, Finnish, Swedish, or English and reloads the application
- **THEN** the interface loads using that saved language

### Requirement: Missing translations fall back to English
The frontend SHALL fall back to the English value whenever a visible UI string or supported weather summary translation is missing from the selected language.

#### Scenario: Missing localized string falls back safely
- **WHEN** the selected language does not define a translation for a visible UI string or supported weather summary
- **THEN** the application displays the English value for that content instead of an empty or broken label