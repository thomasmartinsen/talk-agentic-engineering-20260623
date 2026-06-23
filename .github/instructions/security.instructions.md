---
applyTo: '**/*'
description: 'Security and authentication rules'
---

# Security guidelines

## Context loading
- `src/WeatherApp.Server/Program.cs`
- `src/WeatherApp.Server/Extensions.cs`

## Deterministic requirements
- No secrets in code or markdown
- No hardcoded credentials or connection strings in committed config
- Validate and sanitize new request inputs before using them
- If authentication is added or changed, use standard bearer-token patterns and document the expected flow
- Keep dev-only diagnostics (for example OpenAPI exposure) scoped to development unless explicitly approved

## Structured output
- Security-relevant changes called out in PR notes
- Authentication assumptions explicitly stated
