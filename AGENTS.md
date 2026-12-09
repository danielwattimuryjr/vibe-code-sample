# AGENTS.md

## Mission

Build and maintain a simple shared inventory CRUD application using
React, TypeScript, Vite, Tailwind CSS, shadcn/ui, and Supabase.

The product requirements in `PRD.md` are the source of truth for product
scope and acceptance criteria. Read `PRD.md` before implementing
features. If this file and the PRD conflict, follow the PRD for product
behavior and update the documents when a decision is clarified.

## 1. Scope Guardrails

-   V1 is only a shared inventory item CRUD application.
-   All authenticated users share the same inventory records and have
    equal permissions.
-   Do not implement Admin/Staff roles, ownership-based access,
    suppliers, purchasing, sales, stock movement, warehouses, reporting,
    notifications, barcode features, or other out-of-scope features.
-   Do not add abstractions or dependencies without a concrete need.
-   Prefer the smallest maintainable implementation that satisfies the
    PRD.

## 2. Required Stack

-   React + TypeScript.
-   Vite.
-   Tailwind CSS.
-   shadcn/ui for reusable UI primitives.
-   Supabase JS client for database and authentication.
-   TanStack Query for server state and cache management.
-   React Hook Form + Zod for forms and validation.
-   React Router for routing.

Do not add Express.js, a custom API server, an ORM, or another backend
service for V1.

Use compatible stable package versions. Follow the conventions already
established in the repository instead of replacing working configuration
without a reason.

## 3. Before Making Changes

1.  Inspect the repository structure and existing package scripts.
2.  Read `PRD.md` and this `AGENTS.md`.
3.  Identify existing conventions and reuse them.
4.  Check whether a feature or component already exists before creating
    another.
5.  Keep changes focused on the requested task.
6.  If a requirement is genuinely ambiguous and affects data integrity,
    security, or user-visible behavior, ask for clarification rather
    than inventing a product rule.

Do not overwrite existing work or configuration unrelated to the task.

## 4. Architecture and Project Organization

Use a feature-oriented structure where practical. A suggested structure
is:

``` text
src/
  app/
    providers/
    router/
  components/
    ui/
    layout/
  features/
    auth/
      components/
      hooks/
      services/
      schemas/
      types/
    inventory/
      components/
      hooks/
      services/
      schemas/
      types/
  lib/
    supabase/
    utils/
  styles/
  main.tsx
supabase/
  migrations/
.env.example
PRD.md
AGENTS.md
```

This is a guideline, not a reason to reorganize an existing project
unnecessarily.

Guidelines: - Keep feature-specific code inside its feature directory. -
Keep shared UI primitives in `components/ui`. - Keep Supabase client
initialization in one place. - Keep database access out of
presentational components. - Use small, focused components and hooks. -
Avoid premature generic frameworks and excessive indirection.

## 5. TypeScript and React

-   Enable and respect strict TypeScript settings.
-   Avoid `any`. Use `unknown` when a value is not yet known and narrow
    it safely.
-   Define clear types for inventory records and form inputs.
-   Prefer function components and hooks.
-   Keep components focused on one responsibility.
-   Extract repeated logic only when it is genuinely reused or improves
    clarity.
-   Use stable keys when rendering collections.
-   Avoid unnecessary effects; derive values during render when
    possible.
-   Do not suppress TypeScript or ESLint errors without a documented
    reason.
-   Do not use non-null assertions as a shortcut for missing validation.

## 6. Supabase Rules

-   Initialize one shared Supabase client from environment variables.
-   Expected Vite variables:
    -   `VITE_SUPABASE_URL`
    -   `VITE_SUPABASE_ANON_KEY` (or the project's configured
        publishable-key variable; use one convention consistently)
-   Validate required environment variables at startup and provide a
    clear developer-facing error if missing.
-   Never put the Supabase service-role key in frontend code, Vite
    variables, committed files, or browser storage.
-   Never bypass RLS for convenience.
-   Treat the database as the final authority for permissions and data
    constraints.
-   Use generated Supabase database types when practical; keep types
    aligned with migrations.
-   Do not create a second data-access path that duplicates Supabase
    query logic.

### 6.1 Shared access and RLS

-   All authenticated users have the same CRUD permissions on
    `public.inventory_items`.
-   Do not add `user_id`, `owner_id`, or user-specific filters to
    inventory records unless the PRD is explicitly changed.
-   RLS must be enabled.
-   Policies must restrict all CRUD operations to authenticated users.
-   Test policies with both authenticated and unauthenticated sessions.
-   The frontend must not rely on hidden buttons as an authorization
    mechanism.

### 6.2 Database migrations

-   Store schema changes as ordered SQL migration files under
    `supabase/migrations`.
-   Do not rely on undocumented manual dashboard-only schema changes.
-   Include constraints, indexes, triggers, and RLS policies in
    migrations.
-   Do not edit an already-applied migration to change production
    schema; add a new migration instead.
-   Ensure SKU uniqueness is case-insensitive and consistent with
    application normalization.
-   Keep `updated_at` maintained by the database.
-   Do not use destructive schema changes without explicit approval and
    a migration plan.

## 7. Inventory Domain Rules

The inventory item has these fields:

-   `id`: UUID primary key.
-   `name`: required, non-empty after trimming.
-   `sku`: required, non-empty after trimming, unique
    case-insensitively.
-   `category`: optional text.
-   `stock`: required integer, default 0, cannot be negative.
-   `unit`: required non-empty text.
-   `purchase_price`: optional non-negative decimal.
-   `selling_price`: optional non-negative decimal.
-   `description`: optional text.
-   `created_at`: database-generated timestamp.
-   `updated_at`: database-maintained timestamp.

Rules: - Trim text inputs before saving. - Normalize SKU consistently
(recommended uppercase) and rely on the database unique index as the
final duplicate guard. - Do not silently convert invalid numeric input
to zero. - Preserve optional empty values as `null` where appropriate. -
Do not calculate stock from transactions; V1 stores the current stock
value directly. - Do not introduce category master data; category is
free text.

## 8. Data Fetching and Mutations

-   Use TanStack Query for inventory server state.
-   Use query keys that include all relevant parameters: search,
    category, sort field, sort direction, page, and page size.
-   Use server-side search, filtering, sorting, and pagination through
    Supabase queries.
-   Do not fetch the entire inventory table just to filter or paginate
    in the browser.
-   Use exact count queries when the UI needs a total count.
-   Reset the page to the first page when search, category, or page size
    changes.
-   Use deterministic sorting to avoid unstable pagination.
-   Invalidate or update relevant queries after create, update, and
    delete mutations.
-   Show mutation pending states and prevent accidental repeated
    submissions.
-   Handle Supabase errors explicitly; do not silently swallow errors.
-   Avoid optimistic updates unless rollback behavior is implemented
    correctly.

## 9. Forms and Validation

-   Use React Hook Form with Zod schemas.
-   Share or derive validation rules for create and edit forms so they
    cannot drift.
-   Validate required strings after trimming.
-   Validate stock as an integer greater than or equal to zero.
-   Validate optional prices as numeric values greater than or equal to
    zero.
-   Ensure empty optional numeric fields are represented consistently
    (`null` is preferred).
-   Display Indonesian, field-level validation messages.
-   Preserve user input when a server mutation fails.
-   Disable submit controls while a mutation is pending.

Database constraints must mirror critical validation rules. Client
validation alone is not sufficient.

## 10. Authentication

-   Use Supabase Auth email/password sign-in.
-   Restore and observe the session using the supported Supabase Auth
    APIs.
-   Protect inventory routes.
-   Avoid rendering protected content before the initial session check
    completes.
-   Provide a sign-out action.
-   Handle expired sessions and authentication errors gracefully.
-   Do not build public sign-up screens unless explicitly requested.
-   Do not store passwords or access tokens manually.

## 11. UI and Accessibility

-   All user-facing application copy must be in Indonesian.
-   Keep the UI simple, responsive, and consistent.
-   Use shadcn/ui components where they fit; do not rebuild existing
    primitives.
-   Use semantic HTML and accessible labels.
-   Ensure keyboard navigation and visible focus states.
-   Use dialogs for destructive confirmation.
-   Provide loading, empty, error, and success states.
-   Use toast notifications for concise mutation feedback.
-   Do not use color alone to communicate status.
-   Avoid unnecessary dashboard charts, decorative cards, or navigation
    items.
-   Ensure the inventory table remains usable on smaller screens; use a
    deliberate responsive layout rather than allowing uncontrolled
    horizontal overflow.

## 12. Error Handling and Logging

-   Convert known Supabase errors into clear Indonesian messages for
    users.
-   Do not display raw SQL errors, stack traces, credentials, or tokens.
-   Keep useful diagnostic details in development logs without exposing
    secrets.
-   Handle network failures, duplicate SKU errors, constraint
    violations, missing records, and expired sessions.
-   Do not report success until the mutation has succeeded.

## 13. Security and Configuration

-   Commit `.env.example` with placeholder values only.
-   Keep real `.env` files out of version control.
-   Verify `.gitignore` excludes local secrets.
-   Do not expose service-role credentials.
-   Do not weaken RLS to make local development easier.
-   Do not trust client-supplied user identity or authorization claims.
-   Review dependency additions and avoid unnecessary packages.

## 14. Testing and Quality Checks

Before considering work complete:

1.  Run the project's lint command, if configured.
2.  Run TypeScript type checking.
3.  Run relevant unit/component tests.
4.  Run the production build.
5.  Test the affected flow manually when practical.

Important test cases: - Login, logout, and protected route behavior. -
Two authenticated users see and modify the same records. -
Unauthenticated users cannot read or mutate inventory. - Required fields
reject empty or whitespace-only values. - Duplicate SKUs are rejected
regardless of casing. - Negative or fractional stock values are
rejected. - Negative prices are rejected. - Search matches name and
SKU. - Category filter combines correctly with search. - Sorting and
pagination work together. - Create, edit, and delete update the UI
correctly. - Empty, loading, and error states render correctly.

Do not claim checks passed unless they were actually run. Report any
checks that could not be run.

## 15. Git and Change Discipline

-   Do not reset, force-push, or discard user changes.
-   Do not modify unrelated files.
-   Keep changes small and coherent.
-   Do not add dependencies when existing tools can solve the problem.
-   Do not change product scope without explicit approval.
-   Update `PRD.md` or this file when an approved architectural or
    product decision changes.
-   Provide a concise summary of files changed and checks performed at
    the end of a task.

## 16. Definition of Done

A task is complete only when: - It satisfies the relevant PRD
requirement. - Types and validation are correct. - Loading, success,
empty, and error behavior are handled where relevant. - Security relies
on Supabase Auth and RLS, not frontend-only checks. - Responsive and
accessible behavior is considered. - Relevant lint, type-check, test,
and build commands have been run or their absence/failure is reported. -
No unrelated scope has been introduced.

## 17. Phased Implementation Workflow

The project must be implemented according to `IMPLEMENTATION_PLAN.md` and the phase-specific Markdown files. These documents define the required delivery order and phase acceptance criteria.

### 17.1 Phase sequence

| Phase | Document | Required outcome |
|---|---|---|
| 00 — Project Setup | `PHASE-00-PROJECT-SETUP.md` | Runnable React/Vite foundation, tooling, scripts, and safe environment configuration |
| 01 — Supabase & Authentication | `PHASE-01-SUPABASE-AUTH.md` | Supabase client, database migration, RLS, login, session handling, protected routes |
| 02 — Inventory Domain | `PHASE-02-INVENTORY-DOMAIN.md` | Domain types, Zod schemas, normalization, data-access services, query keys |
| 03 — Inventory List | `PHASE-03-INVENTORY-LIST.md` | Server-side inventory list, search, category filter, sorting, and pagination |
| 04 — Create Item | `PHASE-04-CREATE-ITEM.md` | Validated create-item workflow |
| 05 — Detail & Update | `PHASE-05-DETAIL-UPDATE.md` | Item detail and validated update workflow |
| 06 — Delete Item | `PHASE-06-DELETE-ITEM.md` | Delete confirmation and safe delete workflow |
| 07 — Quality & Handover | `PHASE-07-QUALITY-HANDOVER.md` | Regression testing, responsive/accessibility review, production checks, README |

### 17.2 Mandatory execution protocol

When asked to implement the application or continue development:

1. Read `IMPLEMENTATION_PLAN.md` and identify the current incomplete phase.
2. Read the corresponding phase document completely before changing code.
3. Check the repository and Git status. Preserve existing user changes.
4. Implement only the current phase. Do not start later phases unless explicitly asked.
5. Follow the phase document's tasks, deliverables, and acceptance criteria.
6. Run the checks relevant to the current phase (lint, type-check, tests, and build where applicable).
7. Fix issues introduced by the implementation before marking the phase complete.
8. Update the implementation status in `IMPLEMENTATION_PLAN.md` only when the work and acceptance criteria have actually been verified.
9. At the end, report:
   - What was implemented.
   - Important files created or changed.
   - Commands/checks executed and their actual results.
   - Acceptance criteria completed and any remaining items.
   - Any blocker requiring user input.

Do not mark a phase complete merely because code was written. A phase is complete only when its acceptance criteria have been checked.

### 17.3 Phase boundaries

- Do not implement inventory CRUD before the foundation and domain phases are complete.
- Do not build the inventory list using mock data as a substitute for the Supabase integration required by its phase.
- Do not defer RLS until the end; database security is part of Phase 01.
- Do not implement create, update, or delete ahead of their designated phases unless the user explicitly changes the sequence.
- Do not combine multiple phases into one large implementation unless the user explicitly requests it.
- If a later phase reveals a defect in an earlier phase, make the smallest necessary correction and explain why the earlier phase needed a change.
- If a phase cannot be completed because credentials, Supabase project access, or a product decision is missing, implement only the work that can be safely completed and clearly report the blocker. Never fabricate credentials or claim remote migrations were applied without confirmation.

### 17.4 Repository documentation

The expected project-root documentation is:

```text
AGENTS.md
PRD.md
IMPLEMENTATION_PLAN.md
PHASE-00-PROJECT-SETUP.md
PHASE-01-SUPABASE-AUTH.md
PHASE-02-INVENTORY-DOMAIN.md
PHASE-03-INVENTORY-LIST.md
PHASE-04-CREATE-ITEM.md
PHASE-05-DETAIL-UPDATE.md
PHASE-06-DELETE-ITEM.md
PHASE-07-QUALITY-HANDOVER.md
```

Keep the phase documents aligned with the PRD and this file. If an approved requirement changes, update the relevant documentation before or alongside implementation. The PRD remains the source of truth for product scope; this file governs coding practices; the implementation plan governs execution order.

