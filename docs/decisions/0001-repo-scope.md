# ADR 0001: Keep Repository Scope as an Aspire Weather Demo

- Status: Accepted
- Date: 2026-06-22

## Context
This repository is used to demonstrate agent-driven development workflows with a small, understandable application footprint.

## Decision
Keep the repository intentionally small:
- React frontend for weather display.
- Minimal API backend for weather data.
- Aspire AppHost orchestration with Redis for caching.

Avoid introducing large architecture patterns or additional infrastructure unless explicitly required by a task.

## Consequences
### Positive
- Fast onboarding and iteration.
- Lower maintenance overhead.
- Easier end-to-end reasoning for agent-driven changes.

### Trade-offs
- Limited breadth of enterprise patterns in baseline repo.
- Some advanced scenarios are intentionally out of scope.

## Guardrails
- Keep API routes under `/api`.
- Keep backend/frontend contract changes synchronized.
- Preserve AppHost wiring consistency and service references.
- Prefer small, focused changes over structural rewrites.
