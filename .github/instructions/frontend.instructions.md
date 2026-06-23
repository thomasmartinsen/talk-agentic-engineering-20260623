---
applyTo: 'src/frontend/**/*.{ts,tsx}'
description: 'Rules for React/TypeScript frontend development'
---

# Frontend guidelines

## Context loading
- `src/frontend/src/App.tsx`
- `src/frontend/src/App.css`

## Deterministic requirements
- React + TypeScript only
- Keep API calls relative and under `/api/...`
- Keep component behavior accessible (labels, button semantics, keyboard-safe interactions)
- Keep data contract usage type-safe
- Do not add major frontend frameworks or state libraries without explicit request

## Structured output
- Typed components
- API contract updates reflected in TypeScript interfaces
- Validation notes included (`npm run build` or `npm run lint` as relevant)
