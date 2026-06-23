---
applyTo: '**/*'
description: 'Testing strategy and requirements'
---

# Testing guidelines

## Context loading
- `src/WeatherApp.Server/WeatherApp.Server.http`
- `src/frontend/package.json`

## Deterministic requirements
- Backend behavior changes must be validated with build and endpoint checks
- Use HTTP file scenarios for API regression checks when relevant
- Frontend behavior changes must be validated with lint or build
- No untested critical paths

## Structured output
- Commands run and outcomes summarized
- Gaps or untested risks explicitly called out
