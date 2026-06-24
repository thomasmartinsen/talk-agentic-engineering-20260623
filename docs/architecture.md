# Architecture

## Overview
This repository is a small Aspire-based weather demo with three active projects:

- `src/frontend`: React + TypeScript + Vite web UI.
- `src/WeatherApp.Server`: ASP.NET Core minimal API backend.
- `src/WeatherApp.AppHost`: .NET Aspire orchestration host.

Redis is used by the backend for output caching.

## Runtime topology

```mermaid
flowchart LR
    Browser[Browser UI]
    FE[Frontend Vite App]
    API[WeatherApp.Server]
    Redis[(Redis cache)]
    Host[WeatherApp.AppHost]

    Browser --> FE
    FE -->|GET /api/weatherforecast| API
    API <--> Redis
    Host --> FE
    Host --> API
    Host --> Redis
```

## Backend responsibilities
- Exposes `/api/weatherforecast` under an `/api` route group.
- Generates a 5-day forecast payload in memory.
- Applies output caching for the endpoint with a short TTL.
- Exposes default health endpoints in development through service defaults.

Reference: `src/WeatherApp.Server/Program.cs`

## Frontend responsibilities
- Fetches weather data from `/api/weatherforecast` using relative URLs.
- Shows loading and error states.
- Defaults temperature display to Celsius for new users.
- Supports Fahrenheit/Celsius display toggle and persists user selection in local storage.

Reference: `src/frontend/src/App.tsx`

## Orchestration responsibilities
- Creates Redis resource.
- Wires backend with Redis reference and startup dependency.
- Wires frontend with backend reference and startup dependency.
- Publishes frontend static assets into backend container files.

Reference: `src/WeatherApp.AppHost/AppHost.cs`

## Observability and diagnostics
- OpenAPI mapping is development-only.
- OpenTelemetry wiring is provided via service defaults.
- Health endpoints are available in development.

## Architectural constraints
- Keep changes small and aligned to the existing minimal API architecture.
- Keep routes under `/api`.
- Keep frontend/backend contracts synchronized when payloads change.
- Avoid introducing heavy new frameworks unless explicitly requested.
