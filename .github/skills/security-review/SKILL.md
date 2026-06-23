---
name: security-review
description: Review the WeatherApp Aspire demo for realistic security issues with repository-specific checks, evidence, and reusable daily reporting.
license: Complete terms in LICENSE.txt
---

Use this skill when asked to review the repository for security risks, prepare a recurring security report, or check whether a code change introduces a security regression.

This skill is tailored to the current WeatherApp solution:
- `src/WeatherApp.Server` is a .NET 10 minimal API with one public route at `/api/weatherforecast`.
- `src/frontend` is a React 19 + Vite frontend that fetches the backend via same-origin `/api/weatherforecast`.
- `src/WeatherApp.AppHost` is the Aspire AppHost that exposes the backend externally and wires Redis plus the Vite app.
- Redis is used for output caching, not as a public data store.
- OpenAPI and health endpoints are intentionally development-only.

## Goal

Produce a concise, repeatable security review that is grounded in the current codebase and avoids generic findings that are not supported by the repository.

## Scope

Review these areas on every run:
- Authentication and authorization posture of the backend and any new endpoints.
- Input validation, output encoding, and unsafe rendering or DOM APIs.
- Secrets, connection strings, telemetry export configuration, and configuration drift.
- Dependency risk signals from NuGet and npm artifacts already in the repo.
- API exposure, network surface, caching behavior, and environment-gated diagnostics.
- Frontend and backend changes that expand public attack surface.
- AppHost wiring that changes which resources are reachable externally.

## Exclusions

Do not report speculative issues that are not present in this repo today:
- No SQL injection findings unless a real query layer is added.
- No file upload or filesystem abuse findings unless file handling code exists.
- No CORS findings unless explicit CORS configuration is introduced.
- No CSRF findings unless the repo adds cookie-based authenticated state.
- No broken access control claims on demo-only weather data beyond noting the current unauthenticated posture as a low-severity exposure check.

## Severity model

Use this scale consistently:

| Severity | Use when |
| --- | --- |
| **High** | Credible compromise of secrets, code execution, public admin/data exposure, or a dependency vulnerability already surfaced by repository tooling. |
| **Medium** | Missing transport or host hardening, telemetry/configuration that could leak sensitive data once the app grows, or new public endpoints without sufficient checks. |
| **Low** | Security hygiene gaps with limited current impact in this demo, such as wildcard host allowance or the absence of auth on non-sensitive demo data. |
| **Info** | Important preserved controls, assumptions, or follow-up watch items that should stay stable over time. |

## Review workflow

Follow these steps in order so repeated runs stay consistent.

### 1. Establish the exposed surface
- Inspect `src/WeatherApp.Server/Program.cs` for mapped routes, middleware order, output caching, static file serving, and environment-gated behavior.
- Inspect `src/WeatherApp.AppHost/AppHost.cs` for `.WithExternalHttpEndpoints()`, Redis exposure, and service references.
- Treat the current public surface as:
  - backend: `/api/weatherforecast`
  - frontend: static assets served by the backend
  - diagnostics: OpenAPI and health only in development

### 2. Check transport and host hardening
- Verify whether the backend enforces HTTPS with `UseHttpsRedirection()` or equivalent.
- Verify whether service discovery limits schemes to HTTPS when applicable.
- Check `src/WeatherApp.Server/appsettings.json` for `AllowedHosts`.
- Escalate only when exposure is real:
  - `WithExternalHttpEndpoints()` plus no HTTPS redirection is at least **Medium**.
  - `AllowedHosts: "*"` is usually **Low** unless host-based logic has been added.

### 3. Check authentication and authorization realistically
- Search for `AddAuthentication`, `AddAuthorization`, `UseAuthentication`, `UseAuthorization`, `RequireAuthorization`, and `[Authorize]`.
- If none exist, report the absence of auth only in the context of what the API actually returns.
- Keep this **Low** for the current demo weather endpoint unless the repository starts serving user, tenant, or operational data.

### 4. Check request handling and output safety
- Review backend endpoints for request inputs, deserialization, validation, and any direct use of user input.
- Review frontend files for:
  - `dangerouslySetInnerHTML`
  - `innerHTML`
  - `eval`
  - dynamic script injection
  - direct rendering of untrusted HTML
- Note passes as **Info** when the frontend uses same-origin fetch plus normal JSX text rendering.
- Do not invent input-validation findings when the endpoint accepts no input.

### 5. Check secrets, configuration, and telemetry leakage
- Inspect `.csproj`, `appsettings*.json`, AppHost config, and instruction files for hardcoded secrets or connection strings.
- Review `src/WeatherApp.Server/Extensions.cs` for OTLP or other exporters and whether formatted log messages/scopes are exported.
- Flag telemetry risk only with evidence, such as:
  - `IncludeFormattedMessage = true`
  - `IncludeScopes = true`
  - exporter activation from configuration
- For the current repo, treat this as **Low** unless logs already contain secrets or sensitive payloads.

### 6. Check API and infrastructure exposure
- Confirm Redis is not published externally from AppHost.
- Confirm OpenAPI and health endpoints remain development-only.
- Check whether static file hosting, new routes, or resource wiring expanded exposure unexpectedly.
- Treat accidental production diagnostics exposure as **Medium** or **High** depending on what is exposed.

### 7. Check dependency risk with repository-native evidence
- Run `dotnet build src\WeatherApp.slnx` and capture any `NU190x` warnings as real findings.
- Inspect `src/frontend/package-lock.json` to confirm npm dependencies are lockfile-pinned.
- Prefer actual tool output over generic package-age commentary.
- If a vulnerability is already emitted by build tooling, report it with package name, affected project, and advisory link when shown.

### 8. Filter noise before reporting
- Remove findings that rely on features the repo does not have.
- Downgrade or discard issues whose impact depends on future functionality unless the current code already creates exposure.
- Prefer a short report with strong evidence over a broad list of hypotheticals.

## Project-specific heuristics

Use these heuristics to improve accuracy:
- Treat the AppHost as the source of truth for external exposure. If Redis is only added with `AddRedis("cache")` and the server alone gets `.WithExternalHttpEndpoints()`, do not claim Redis is public.
- Treat the frontend as low-risk for XSS unless a change introduces unsafe DOM sinks. Rendering weather summaries in JSX text nodes is safe by default.
- Treat missing auth as low severity while the backend only returns generated demo weather data.
- Preserve the current development-only gates for `MapOpenApi()` and `MapHealthChecks(...)`; report regressions if those gates are removed.
- Pay attention to `UseFileServer()` because it means backend static hosting is part of the public surface.
- Pay attention to `AllowedHosts`, HTTPS enforcement, and OTLP export settings because they are already present in this repo and easy to regress.

## Report format

Return findings in this format every time:

```markdown
## Security review

### Findings
| Severity | Area | Evidence | Risk | Recommended remediation |
| --- | --- | --- | --- | --- |
| Medium | Transport security | `src/WeatherApp.AppHost/AppHost.cs:5-9` exposes external HTTP endpoints and `src/WeatherApp.Server/Program.cs` has no HTTPS redirection. | Traffic may be served without transport protection if TLS termination is absent upstream. | Add HTTPS enforcement or document trusted TLS termination and restrict schemes accordingly. |

### Confirmed controls
- `src/WeatherApp.Server/Program.cs` exposes OpenAPI only in development.
- `src/WeatherApp.AppHost/AppHost.cs` does not publish Redis externally.

### Not applicable in current repo
- No database query layer to assess for SQL injection.
- No file upload or filesystem write path.

### Daily follow-up
- Watch for new externally exposed endpoints, auth additions, telemetry changes, or dependency warnings.
```

## Daily execution guidance

For a recurring daily review:
1. Inspect only the current repository state; do not compare against generic web-app checklists.
2. Re-run `dotnet build src\WeatherApp.slnx` so dependency warnings remain current.
3. Re-check `src/WeatherApp.Server/Program.cs`, `src/WeatherApp.Server/Extensions.cs`, `src/WeatherApp.Server/appsettings.json`, `src/WeatherApp.AppHost/AppHost.cs`, and `src/frontend/src/App.tsx` first, then expand only if the changed files introduce new security surfaces.
4. Keep the report stable by preserving severity thresholds and the exclusions above.
5. If there are no material changes, say so explicitly instead of generating filler findings.

## Output requirements

- Every finding must cite concrete file evidence.
- Every finding must include a severity and one recommended remediation.
- Call out preserved controls so reviewers know what is intentionally secure today.
- State when a commonly expected check is not applicable to this repo.
- Keep the report concise enough for daily use; prefer 3-6 strong findings over a long, noisy list.
