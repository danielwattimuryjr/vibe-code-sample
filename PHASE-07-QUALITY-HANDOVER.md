# Phase 07 — Quality, Responsive UI & Handover

## Objective

Complete functional verification, accessibility and responsive polish, and developer handover documentation.

## Scope

- Cross-feature regression testing.
- RLS/auth verification.
- Responsive and accessibility review.
- Error/loading/empty state review.
- Production build and lint/type checks.
- README and environment setup documentation.

## Tasks

1. Walk through login and logout.
2. Verify unauthenticated route and database access restrictions.
3. Verify shared inventory behavior using two authenticated users.
4. Walk through create, list, detail, update, and delete.
5. Test duplicate SKU values with different casing.
6. Test invalid stock and price values at UI and database levels.
7. Test search by name and SKU.
8. Test category filter combined with search.
9. Test sorting combined with pagination.
10. Test empty inventory and no search results.
11. Test network failures and expired sessions where practical.
12. Review responsive layouts at mobile, tablet, and desktop sizes.
13. Review keyboard navigation, focus visibility, form labels, and dialog accessibility.
14. Run lint, type-check, automated tests, and production build.
15. Add/update README with installation, environment variables, Supabase setup, migration instructions, user provisioning, and scripts.
16. Remove temporary debug UI and unused code.

## Deliverables

- Regression-tested V1.
- Responsive and accessible UI.
- Passing quality checks (or a clear report of failures/unavailable checks).
- README and setup instructions.
- Final list of known limitations.

## Acceptance criteria

- All PRD acceptance criteria are verified.
- RLS is tested independently of frontend route guards.
- Two users share the same inventory records.
- No service-role secret is exposed.
- Search, filter, sort, and pagination work together.
- CRUD flows work end to end.
- No critical console errors remain.
- Lint, type-check, tests, and production build pass, or failures are documented accurately.
- No out-of-scope features have been introduced.

## Release checklist

- [ ] PRD acceptance criteria verified.
- [ ] Database migration committed and applied.
- [ ] RLS policies verified.
- [ ] Environment variables documented.
- [ ] `.env` excluded from Git.
- [ ] Two-user shared-data test completed.
- [ ] CRUD regression completed.
- [ ] Responsive and accessibility review completed.
- [ ] Lint/type-check/tests/build executed.
- [ ] README updated.
