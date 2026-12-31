# AGENTS.md

Working instructions and conventions for AI coding assistants and human contributors working on **Gifts**.

## Project Overview

- **Project:** Gifts (Web Application)
- **Status:** Planning / Documentation setup
- **Source of Truth:**
  - Product scope: [docs/PRD.md](./docs/PRD.md)
  - Technical design: [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
  - UI & design tokens: [docs/DESIGN.md](./docs/DESIGN.md)
  - Task sequence: [docs/ROADMAP.md](./docs/ROADMAP.md)
  - Decision log: [docs/DECISIONS.md](./docs/DECISIONS.md)

## Coding Conventions

- **Naming:**
  - Files/folders: `kebab-case` for routes and utilities, `PascalCase` for UI components (adjust once framework is chosen).
  - Functions/variables: `camelCase`; constants: `UPPER_SNAKE_CASE`; types/interfaces: `PascalCase`.
- **Formatting & Types:**
  - Keep modules small, focused, and strictly typed.
  - Prefer explicit error handling and clear user-facing error messages.
  - Follow the project's formatter/linter configuration once initialized.
- **Components & API:**
  - Separate UI rendering, state/hooks, and data-fetching logic.
  - Validate all external inputs at API boundaries before touching the database.
  - Keep secrets in environment variables; never hardcode credentials.

## Directory Map

| Path | Purpose |
| --- | --- |
| `docs/` | Product, architecture, design, roadmap, and ADR docs |
| `src/` | Application source code _(to be created during setup)_ |
| `public/` | Static assets _(to be created during setup)_ |
| `tests/` | Unit, integration, and E2E tests _(to be created during setup)_ |

## Common Commands

_Update these commands once the framework and package manager are initialized._

```bash
# Development server
npm run dev

# Type check & lint
npm run lint

# Run tests
npm test

# Production build
npm run build
```

## Do's & Don'ts

### Do
- Keep changes minimal, readable, and aligned with `docs/PRD.md`.
- Update `docs/DECISIONS.md` when making significant architectural choices.
- Update `CHANGELOG.md` under `[Unreleased]` for meaningful user-facing changes.
- Verify changes with build, lint, or tests before concluding work.
- Design UI responsively (mobile-first) and follow accessibility basics in `docs/DESIGN.md`.

### Don't
- Do not commit `.env` files, API keys, or secrets.
- Do not introduce large dependencies without documenting the rationale in `docs/DECISIONS.md`.
- Do not expand MVP scope without updating `docs/PRD.md` and `docs/ROADMAP.md`.
- Do not suppress errors silently or leave dead/commented-out code behind.
