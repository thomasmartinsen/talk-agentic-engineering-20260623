## ADDED Requirements

### Requirement: Users can choose the application theme
The frontend SHALL provide an in-app theme switch that allows users to change between light mode and dark mode from the main application interface.

#### Scenario: Theme switch is available
- **WHEN** the main application view is rendered
- **THEN** the user can find a theme switch in the top-left area of the interface

#### Scenario: Theme changes immediately
- **WHEN** the user changes the theme switch from light mode to dark mode or from dark mode to light mode
- **THEN** the application theme updates immediately without a page reload

### Requirement: Light mode is the default theme
The frontend SHALL default to light mode for users who do not already have a saved theme preference.

#### Scenario: New user sees light mode
- **WHEN** the application loads and no saved theme preference exists
- **THEN** the interface uses light mode

### Requirement: Theme preference is persisted
The frontend SHALL persist an explicit theme selection and restore it on subsequent page loads.

#### Scenario: Saved dark mode is restored
- **WHEN** the user previously selected dark mode and reloads the application
- **THEN** the interface loads in dark mode

#### Scenario: Saved light mode is restored
- **WHEN** the user previously selected light mode and reloads the application
- **THEN** the interface loads in light mode

### Requirement: Major UI elements remain readable in both themes
The frontend MUST apply theme-aware styling so that major UI elements remain readable and visually consistent in both light mode and dark mode.

#### Scenario: Interactive and text-heavy elements remain legible
- **WHEN** the user views buttons, navigation links, card content, loading states, and error messaging in either theme
- **THEN** those elements present readable text, visible focus states, and sufficient visual separation from their backgrounds