# Skills

Custom skills in this folder provide optional behavior overrides for specific task types.

## Conventions
- Keep each skill self-contained in its own folder with a `SKILL.md` file.
- Keep scope explicit so skills are invoked only for matching tasks.
- Prefer repository-aware guidance over generic framework guidance.
- Avoid conflicting with `.github/copilot-instructions.md`.

## Current skills
- `frontend-design`: used for intentional visual redesign work in the frontend.
- `http-regression`: generates and updates API HTTP scenario checks.
- `aspire-orchestration`: guides safe edits in AppHost orchestration wiring.
- `security-review`: produces repository-specific security findings with evidence, severity, and daily review guidance.
