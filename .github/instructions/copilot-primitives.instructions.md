---
applyTo: '.github/**/*.md'
description: 'Quality rules for agent, instruction, skill, and Copilot primitive files'
---

# Copilot primitives guidelines

## Context loading
- `.github/copilot-instructions.md`
- `.github/skills/readme.md`

## Deterministic requirements
- Every agent file must include valid YAML frontmatter with `name`, `model`, `description`, and `tools`.
- Every instruction file must include valid YAML frontmatter with `applyTo` and `description`.
- Keep language repository-specific; do not reference unrelated products or architectures.
- Keep requirements actionable and testable, not aspirational.
- Keep instructions mutually compatible; avoid contradictory rules.

## Structured output
- Intent and scope clearly stated
- Deterministic requirements present
- Structured output expectations present
