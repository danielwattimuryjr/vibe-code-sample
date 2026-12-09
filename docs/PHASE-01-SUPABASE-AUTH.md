# Phase 01 — Supabase Foundation & Authentication

## Objective

Connect the frontend to Supabase, establish the shared inventory database security foundation, and implement email/password authentication with protected routes.

## Scope

- Supabase client initialization.
- Environment variable validation.
- SQL migration for `public.inventory_items`.
- Indexes, constraints, and `updated_at` trigger.
- RLS enabled with authenticated-user CRUD policies.
- Login, session restoration, logout, and protected routes.

## Tasks

1. Create or select the Supabase project.
2. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (or the chosen publishable-key variable) in local environment.
3. Implement one shared Supabase client.
4. Add a versioned SQL migration based on the schema in `PRD.md`.
5. Ensure SKU uniqueness is case-insensitive.
6. Enable RLS and add SELECT, INSERT, UPDATE, and DELETE policies for authenticated users.
7. Apply the migration to the development Supabase project.
8. Implement an auth provider or equivalent session state using Supabase Auth.
9. Build the Indonesian login screen.
10. Add protected route handling and a sign-out action.
11. Handle initial session loading and invalid/expired sessions.
12. Verify access with two distinct authenticated users.

## Deliverables

- Supabase client module.
- Database migration.
- Auth state/session integration.
- Login page.
- Protected route behavior.
- Logout action.

## Acceptance criteria

- A valid user can sign in and sign out.
- Session survives a page refresh.
- Unauthenticated users cannot access protected routes.
- Two authenticated users can access the same inventory table.
- Unauthenticated requests cannot read or mutate inventory data.
- Authenticated users can perform CRUD at the database policy level.
- Service-role key is not present in frontend environment or source.
- RLS is enabled and tested.

## Security verification

Test the policies using separate authenticated sessions and an unauthenticated session. Do not treat the fact that the UI hides a page as proof of database security.

## Handoff

Document Supabase project setup, required environment variables, how to apply migrations, and how development users are provisioned. Public self-registration is not part of V1 unless separately approved.
