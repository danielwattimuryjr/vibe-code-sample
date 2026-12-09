# Phase 00 — Project Setup

## Objective

Create the application foundation and establish a clean, reproducible local development environment.

## Scope

- Inspect the repository before changing files.
- Initialize React + TypeScript + Vite if the repository is empty.
- Configure Tailwind CSS.
- Install and configure shadcn/ui.
- Install React Router, TanStack Query, Supabase JS, React Hook Form, and Zod.
- Configure TypeScript strictness and linting.
- Establish a minimal application entry point and route structure.
- Add `.env.example` and ensure local `.env` files are ignored by Git.
- Add or place `PRD.md`, `AGENTS.md`, and this implementation roadmap in the project root.

## Suggested initial structure

```text
src/
  app/
    providers/
    router/
  components/
    ui/
    layout/
  features/
    auth/
    inventory/
  lib/
    supabase/
    utils/
  styles/
  main.tsx
supabase/
  migrations/
.env.example
.gitignore
AGENTS.md
PRD.md
IMPLEMENTATION_PLAN.md
```

Adjust this structure to existing repository conventions rather than reorganizing without need.

## Tasks

1. Inspect current files, package manager, scripts, and Git status.
2. Scaffold Vite React TypeScript only if no app already exists.
3. Configure Tailwind and verify styles render.
4. Initialize shadcn/ui and add only the primitives needed initially.
5. Install the approved dependencies.
6. Configure React Router and TanStack Query providers.
7. Add a minimal app shell and a temporary home/health screen.
8. Add `.env.example` with placeholder Supabase variables.
9. Verify `.gitignore` excludes `.env`, `.env.*` except `.env.example`, and build artifacts.
10. Add useful scripts for dev, build, lint, and type-check where applicable.

## Deliverables

- Runnable Vite application.
- Tailwind and shadcn/ui configured.
- Router and query providers wired.
- Initial folder structure.
- `.env.example` and safe `.gitignore`.
- Working development and production build scripts.

## Acceptance criteria

- `npm run dev` (or the repository's package-manager equivalent) starts successfully.
- Production build succeeds.
- TypeScript type-check succeeds.
- Tailwind styles render in the browser.
- No Supabase secrets are committed.
- No inventory business logic is implemented in this phase.

## Out of scope

- Supabase schema and auth implementation.
- Inventory CRUD.
- Dashboard metrics or charts.

## Handoff

Record the package manager, key scripts, dependency versions, and any setup decisions. Do not proceed if the base app cannot run cleanly.
