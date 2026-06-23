---
applyTo: 'src/**/*.{cs,ts,tsx}'
description: 'Cross-project contract safety rules when API shapes or routes change'
---

# API change guidelines

## Context loading
- `src/WeatherApp.Server/Program.cs`
- `src/frontend/src/App.tsx`
- `src/WeatherApp.Server/WeatherApp.Server.http`

## Deterministic requirements
- Any API route or payload change in backend must be reflected in frontend types and usage.
- Keep API routes under `/api`.
- If cache behavior changes, document expected TTL/invalidations in the change notes.
- Add or update HTTP scenarios for changed endpoint behavior when relevant.
- Include build validation for both affected projects.

## Structured output
- Contract delta summary
- Frontend alignment confirmation
- HTTP scenario updates listed
- Validation command outcomes listed
