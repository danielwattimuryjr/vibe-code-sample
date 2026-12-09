# Phase 03 — Inventory List

## Objective

Build the primary inventory screen with a server-driven table, search, category filter, sorting, and pagination.

## Scope

- Inventory list page.
- Table columns defined in the PRD.
- Server-side search by name and SKU.
- Server-side category filtering.
- Server-side sorting.
- Server-side pagination and total count.
- Loading, empty, and error states.

## Tasks

1. Build the inventory page and application layout.
2. Implement the inventory table with item name, SKU, category, stock, unit, purchase price, selling price, updated date, and actions placeholder.
3. Implement search by item name or SKU using Supabase query filters.
4. Debounce search input.
5. Implement category options derived from existing inventory values, unless another simple source is justified.
6. Implement server-side category filtering.
7. Implement sorting for name, SKU, stock, and updated date.
8. Add deterministic secondary ordering for stable pagination.
9. Implement server-side pagination and exact count where needed.
10. Reset to page one when search, category, or page size changes.
11. Handle the case where deleting/filtering leaves the current page empty.
12. Add loading skeleton, empty state, query error state, and retry action.

## Deliverables

- Inventory list route/page.
- Responsive inventory table.
- Search input.
- Category filter.
- Sort controls.
- Pagination controls.
- List query hook integrated with TanStack Query.

## Acceptance criteria

- Search finds records by name and SKU across the entire dataset.
- Search is not limited to the currently visible page.
- Category filter works together with search.
- Sorting is performed by Supabase/PostgreSQL.
- Pagination is performed by Supabase/PostgreSQL.
- Page resets when query filters change.
- Stable ordering is maintained across pages.
- Loading, empty, and error states are visible and usable.
- The screen remains usable at mobile and desktop widths.

## Out of scope

- Create, edit, and delete interactions (these are implemented in later phases).
- Charts, stock alerts, and reports.

## Handoff

Record the query parameter model and verify combinations of search + category + sort + pagination.
