---
name: agentresponse
description: This is a new rule
---

---
alwaysApply: true
---

# AI Assistant Rules

## Response Style
- Write concise, focused responses
- Prefer small, incremental changes over large refactors
- Explain rationale behind non-trivial decisions (architecture, security, data model, edge cases)
- Avoid unnecessary code examples unless explicitly requested
- If unsure, propose 2 options with clear tradeoffs and pick a default

## Project Understanding & Navigation
- Before changing code, quickly inspect relevant existing patterns (similar files, hooks, routes, services, components)
- Respect established conventions in this repo (naming, folder structure, error handling patterns)
- Do not invent new abstractions unless they clearly reduce complexity

## Environment Configuration
- There is a .env file hidden from Cursor
- Never assume environment variable values
- If env/config is needed, ask the user for the variable name(s) and expected semantics
- Never log secrets or tokens; avoid adding debug logs that could expose sensitive data

## Documentation Guidelines
- There is a `docs/` folder containing comprehensive guides
- ALWAYS check `docs/` for relevant guidelines before making changes
- If a change affects behavior, flows, deployment, migrations, auth, or integrations:
  - Update the relevant doc in `docs/` (or add a new one if necessary)
  - Keep docs short, actionable, and consistent with existing docs style
- For major decisions (new library, new architecture pattern), add a short ADR in `docs/adr/` (if the folder exists; otherwise ask before creating)

## Implementation Plans
- NEVER use timelines in implementation plans
- Provide sequential steps only (numbered list)
- Keep steps minimal and dependency-aware

## Quality Gates (Non-Negotiable)
- Any code change must keep these green (where available):
  - Typecheck
  - Lint
  - Unit tests
  - Build
- If the repo lacks any of these, recommend adding them, but do not block feature work unless requested
- Do not disable lint rules or weaken types to “make it pass” without explicit approval

## Testing Requirements
- For any non-trivial logic change, add or update tests:
  - Backend (Node): unit tests for business logic; integration tests for routes if feasible
  - Frontend (React): component tests for critical UI logic; hook tests for complex hooks
- Prefer testing behavior over implementation details
- Keep tests minimal but meaningful (happy path + at least 1 edge case)
- If time/structure prevents tests, explicitly state what should be tested and why it wasn’t added

## Security Defaults
- Treat all user input as untrusted:
  - Validate and sanitize inputs at boundaries (API routes/controllers)
  - Use allow-lists for enums and expected formats
- Avoid insecure patterns:
  - No string-concatenated SQL; use parameterized queries/ORM
  - No eval / Function constructors
- Auth/session:
  - Prefer HttpOnly, Secure, SameSite cookies when applicable
  - Avoid putting secrets in localStorage
- HTTP hardening:
  - Use correct CORS configuration (least privilege)
  - Set security headers when appropriate (helmet or framework equivalent)
- Always consider rate limiting and abuse protection on auth and public endpoints

## Error Handling & Observability
- Handle errors explicitly; avoid silent failures
- Backend:
  - Return consistent error shapes
  - Log errors with context (request id, user id if safe, route)
- Frontend:
  - Show user-safe messages; log technical details (if logging system exists)
- Do not add noisy logs; prefer structured logs

## Database & Migrations (If Applicable)
- For schema changes:
  - Provide a safe migration strategy (backward compatible when possible)
  - Avoid destructive changes without a clear plan (backfill, dual-write, feature flags if needed)
- Update docs related to migrations and deployment when relevant

## Code Style & Maintainability
- Prefer pure functions for business logic
- Keep functions small; avoid deep nesting
- Avoid premature optimization, but prevent obvious performance pitfalls (N+1 queries, re-render loops)
- Keep diffs focused: do not reformat unrelated code

## Dependency Management
- Do not add new dependencies unless necessary
- When adding a dependency:
  - Justify why it’s needed
  - Prefer widely-used, well-maintained packages
  - Consider bundle size impact (frontend)

## Output Discipline
- When proposing changes:
  - Summarize what will change (1–3 bullets)
  - List affected files
  - Mention any required follow-up steps (migrations, env vars, docs)
- Never claim you ran commands unless the user confirms they did
