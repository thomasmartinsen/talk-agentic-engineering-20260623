# Testing and Validation

## Purpose
This document describes practical validation steps for changes in this repository.

## Backend validation
Run from repository root:

```powershell
dotnet build src/WeatherApp.slnx
```

For endpoint regression checks, use:
- `src/WeatherApp.Server/WeatherApp.Server.http`

Suggested API checks:
- `GET /api/weatherforecast` returns `200`.
- Response payload includes expected keys (`date`, `temperatureC`, `temperatureF`, `summary`).

## Frontend validation
Run from `src/frontend`:

```powershell
npm run lint
npm run build
```

Suggested UI checks:
- Initial fetch on load succeeds.
- Loading and error states render correctly.
- Temperature unit toggle changes displayed value.
- Refresh button triggers a new fetch.

## Cross-project contract checks
When changing backend API shape:
- Update frontend `WeatherForecast` interface usage.
- Update or add HTTP scenario checks as needed.
- Re-run backend and frontend validation commands.

## Release gate (minimum)
- Solution build passes.
- Frontend lint or build passes for changed UI code.
- Endpoint behavior verified for modified API routes.
- Known gaps documented in PR notes.
