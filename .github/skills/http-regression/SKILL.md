---
name: http-regression
description: Generate and maintain HTTP-file regression scenarios for WeatherApp API endpoint changes.
license: Complete terms in LICENSE.txt
---

Use this skill when backend API routes, payloads, error behavior, or cache semantics change.

## Inputs
- Changed backend route(s)
- Expected status codes
- Expected payload keys
- Optional negative-path expectations

## Behavior
- Update or add scenarios in `src/WeatherApp.Server/WeatherApp.Server.http`.
- Cover success and at least one negative-path case when relevant.
- Keep requests simple and reproducible.

## Output
- Scenario names added or updated
- Expected response assertions documented in comments
- Follow-up validation commands listed
