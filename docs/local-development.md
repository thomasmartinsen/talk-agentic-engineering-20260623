# Local Development

## Prerequisites
- .NET 10 SDK
- Node.js (current LTS recommended)

## Run with Aspire AppHost (recommended)
From repository root:

```powershell
dotnet run --project src/WeatherApp.AppHost
```

This starts orchestration for backend, frontend, and Redis.

The frontend now includes a theme switch in the top-left area of the app shell. New users start in light mode, and explicit light or dark theme selections are restored from browser local storage on reload.

## Run frontend checks
From `src/frontend`:

```powershell
npm install
npm run lint
npm run build
```

## Run backend build
From repository root:

```powershell
dotnet build src/WeatherApp.slnx
```

## API quick check
Use:
- `src/WeatherApp.Server/WeatherApp.Server.http`

The default host variable in that file is currently:
- `http://localhost:5432`

Adjust as needed for your local run profile.

## Common troubleshooting
- If frontend cannot load data, verify backend route `/api/weatherforecast` is reachable.
- If backend fails on startup, verify Redis dependency starts successfully via AppHost orchestration.
- If OpenAPI or health endpoints are not visible, check you are running in Development environment.
- If theme changes do not persist between reloads, verify browser local storage is available and not being cleared between sessions.
