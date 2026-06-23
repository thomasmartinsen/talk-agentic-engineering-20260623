---
applyTo: 'src/WeatherApp.Server/**/*.{cs}'
description: 'Rules for .NET Aspire backend services'
---

# Backend guidelines

## Context loading
- `src/WeatherApp.Server/Program.cs`
- `src/WeatherApp.Server/Extensions.cs`

## Deterministic requirements
- .NET 10 with Aspire
- Keep API routes under `/api`
- Preserve service defaults, OpenTelemetry wiring, and health endpoint patterns
- Preserve output-caching behavior unless intentionally changed for the feature
- Keep backend concerns in backend code (no frontend rendering logic)
- No secrets in source code or configuration files committed to the repo

## Structured output
- API contract updates documented in PR notes when changed
- Validation steps included (`dotnet build` and endpoint verification)
- Any cache behavior change explicitly noted
