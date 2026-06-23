---
applyTo: 'src/WeatherApp.AppHost/**/*.cs'
description: 'Rules for .NET Aspire AppHost orchestration changes'
---

# AppHost guidelines

## Context loading
- `src/WeatherApp.AppHost/AppHost.cs`
- `src/WeatherApp.Server/Program.cs`

## Deterministic requirements
- Keep Aspire resource wiring explicit and readable.
- Keep service names stable unless renaming is explicitly required.
- Keep `WithReference(...)` and `WaitFor(...)` relationships consistent with runtime dependencies.
- Preserve health check and endpoint assumptions used by AppHost wiring.
- Avoid adding external endpoints unless required for the change.

## Structured output
- Service graph changes summarized
- Runtime impact documented
- Validation commands and outcomes listed
