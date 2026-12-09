# Inventory App — Implementation Roadmap

**Project:** Simple Shared Inventory Management System  
**Stack:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Supabase, TanStack Query, React Hook Form, Zod, React Router  
**Source of truth:** `PRD.md` and `AGENTS.md`

## Delivery strategy

Implement the application in small, verifiable phases. Complete each phase's acceptance criteria before moving to the next. Keep the V1 scope limited to shared inventory CRUD for authenticated users.

## Implementation status

- **Phase 00 — Project Setup:** Complete — verified 2026-12-09
- **Phase 01 — Supabase Foundation & Authentication:** Incomplete — local implementation verified; remote migration and RLS verification require Supabase credentials
- **Phase 02 — Inventory Domain Foundation:** Complete — verified 2026-12-09
- **Phase 03 — Inventory List:** Complete — verified 2026-12-09
- **Phase 04 — Create Inventory Item:** Complete — verified 2026-12-09
- **Phase 05 — Item Detail & Update:** Complete — verified 2026-12-09
- **Phase 06 — Delete Inventory Item:** Complete — verified 2026-12-09
- **Phase 07 — Quality, Responsive UI & Handover:** Incomplete — executable quality checks pass; live Supabase, RLS, two-user CRUD, and manual device/accessibility verification remain blocked

## Phase overview

| Phase | Name | Main outcome |
|---|---|---|
| 00 | Project Setup | Running React/Vite project with core tooling |
| 01 | Supabase Foundation & Authentication | Supabase connection, database migration, login and protected routes |
| 02 | Inventory Domain Foundation | Typed inventory model, validation, and data-access layer |
| 03 | Inventory List | Inventory table with server-side search, filtering, sorting, pagination |
| 04 | Create Inventory Item | Validated create flow |
| 05 | Item Detail & Update | Detail and edit flows |
| 06 | Delete Inventory Item | Safe delete with confirmation |
| 07 | Quality, Responsive UI & Handover | End-to-end verification, polish, and setup documentation |

## Global implementation rules

- Read `PRD.md` and `AGENTS.md` before implementation.
- Do not add features outside the approved V1 scope.
- Use Supabase directly from the frontend; do not add an Express server or ORM.
- All authenticated users share the same inventory data and have equal CRUD permissions.
- Enforce access with Supabase Auth and PostgreSQL RLS.
- Never expose a Supabase service-role key to the browser.
- Use server-side search, category filtering, sorting, and pagination.
- Use Indonesian for all user-facing UI copy.
- Do not claim a check passed unless it was actually executed.
- Preserve existing repository work; do not overwrite unrelated files.

## Recommended execution order

1. Execute Phase 00 and verify the app runs locally.
2. Execute Phase 01 and verify auth plus RLS using at least two users.
3. Execute Phase 02 and verify data types and validation.
4. Execute Phase 03 and verify list query combinations.
5. Execute Phases 04–06 for the complete CRUD lifecycle.
6. Execute Phase 07 before declaring V1 complete.

## Definition of release readiness

V1 is ready when every phase is complete, the PRD acceptance criteria pass, database RLS has been verified, and the production build succeeds.
