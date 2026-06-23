---
name: aspire-orchestration
description: Safely design and update .NET Aspire AppHost resource wiring for WeatherApp.
license: Complete terms in LICENSE.txt
---

Use this skill when changing `src/WeatherApp.AppHost/AppHost.cs` or related orchestration behavior.

## Focus areas
- Resource dependencies via `WithReference(...)`.
- Startup dependency ordering via `WaitFor(...)`.
- Service naming stability and endpoint assumptions.
- Frontend publishing integration behavior.

## Rules
- Preserve existing orchestration style unless a change requires deviation.
- Keep changes minimal and explain service graph impact.
- Validate with solution build and a quick runtime sanity check when feasible.

## Output
- Orchestration delta summary
- Dependency graph impact
- Validation steps and outcomes
