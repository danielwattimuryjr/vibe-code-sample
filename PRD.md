# Product Requirements Document (PRD)

## Simple Inventory Management System

-   **Product:** Simple Inventory Management System
-   **Version:** 1.0
-   **Status:** Initial specification
-   **Last updated:** 2026-12-09

## 1. Product Overview

A lightweight, web-based inventory application that allows multiple
authenticated users to manage one shared inventory. Every authenticated
user can view, create, update, and delete inventory items. The
application is intentionally limited to basic item CRUD and inventory
browsing.

The frontend communicates directly with Supabase. No custom Express.js
or separate application backend is required for V1.

## 2. Goals

-   Provide a simple and reliable shared inventory list.
-   Allow authenticated users to create, view, edit, and delete items.
-   Make items easy to find using search, category filtering, sorting,
    and pagination.
-   Enforce access at the database level using Supabase Row Level
    Security (RLS).
-   Keep the implementation small, maintainable, and easy to extend.

## 3. Non-goals

The following are explicitly outside V1 scope:

-   Purchase orders, sales orders, procurement, and supplier management.
-   Stock-in / stock-out transactions or stock movement history.
-   Warehouse, branch, or multi-location management.
-   Barcode scanning and label printing.
-   Import/export, bulk editing, and bulk deletion.
-   Audit log or per-field change history.
-   Advanced reporting, forecasting, and analytics.
-   Role-based permissions or Admin/Staff roles.
-   User management screens.
-   Product images or file uploads.
-   Notifications and low-stock alerts.
-   Unit conversion or inventory valuation.

## 4. Users and Access Model

### 4.1 Authentication

-   Users must sign in before accessing the application.
-   Use Supabase Auth with email and password.
-   V1 does not require public self-registration unless explicitly
    enabled during project setup. The initial users may be created
    through the Supabase dashboard or an approved invitation flow.
-   Unauthenticated users must be redirected to the login screen.
-   Authenticated users can sign out.

### 4.2 Shared inventory

-   All authenticated users access the same inventory dataset.
-   All authenticated users have equal permissions.
-   Any authenticated user can create, read, update, and delete any
    inventory item.
-   Items are not privately owned by an individual user.
-   Do not add owner-based filtering or Admin/Staff roles in V1.

### 4.3 Security

-   Enable RLS on the inventory table.
-   Policies must allow `SELECT`, `INSERT`, `UPDATE`, and `DELETE` only
    when `auth.uid() IS NOT NULL`.
-   Never expose the Supabase service-role key in frontend code.
-   The anon/publishable key may be used in the frontend with RLS
    enabled.
-   Treat client-side validation as a usability feature; database
    constraints and RLS remain the security boundary.

## 5. Technology Stack

  Layer                 Technology
  --------------------- ---------------------
  Language              TypeScript
  Frontend              React
  Build tool            Vite
  Styling               Tailwind CSS
  UI components         shadcn/ui
  Backend platform      Supabase
  Database              Supabase PostgreSQL
  Authentication        Supabase Auth
  Data fetching/cache   TanStack Query
  Forms                 React Hook Form
  Validation            Zod
  Routing               React Router

Use current compatible stable versions at project initialization. Do not
introduce an ORM, Express server, or additional backend service for V1.

## 6. Functional Requirements

### FR-01: Authentication

-   The application provides a login page with email and password
    fields.
-   Invalid credentials display a clear, non-technical error message.
-   Authenticated users can access protected application routes.
-   The session persists across page refreshes using Supabase Auth
    session handling.
-   Users can sign out.
-   Loading and authentication error states are visible and handled.

### FR-02: Inventory List

-   Display inventory items in a table.
-   Show at minimum: item name, SKU, category, stock quantity, unit,
    purchase price, selling price, and available row actions.
-   Optional values may display a dash or another consistent empty-state
    indicator.
-   Provide a clear loading state.
-   Provide an empty state when no items exist.
-   Provide an error state with a retry action when loading fails.
-   Default sorting: most recently updated first, unless implementation
    constraints require a documented alternative.

### FR-03: Create Item

-   Authenticated users can open a create-item form.
-   Validate required fields before submission.
-   Prevent duplicate SKU values.
-   On success, close or reset the form and refresh the inventory list.
-   On failure, preserve entered values and show a useful error.
-   Show a pending state and prevent accidental duplicate submission.

### FR-04: View Item Details

-   Users can open an item's detail view.
-   Display all item fields, including description and timestamps where
    useful.
-   Handle a missing or deleted item gracefully.

### FR-05: Update Item

-   Authenticated users can edit any existing item.
-   The form is prefilled with current values.
-   Apply the same validation rules as item creation.
-   On success, update the list and detail view.
-   On failure, preserve user input and show a useful error.

### FR-06: Delete Item

-   Authenticated users can delete any item.
-   Require a confirmation dialog before deletion.
-   Clearly identify the item being deleted.
-   On success, remove the item from the visible list.
-   On failure, keep the item visible and show an error.

### FR-07: Search

-   Search by item name or SKU.
-   Search should be case-insensitive where supported by PostgreSQL
    query behavior.
-   Search is applied on the server through Supabase queries, not only
    to the currently loaded page.
-   Debounce input to avoid sending a request on every keystroke.
-   Reset pagination when the search term changes.

### FR-08: Category Filter

-   Allow filtering by category.
-   Include an option to show all categories.
-   Category filtering must be applied on the server.
-   Reset pagination when the selected category changes.
-   Items with no category should remain accessible when the
    all-categories filter is selected.

### FR-09: Sorting

-   Allow sorting relevant table columns, at minimum item name, SKU,
    stock, and updated date.
-   Sorting must be applied by the database query.
-   Show the active sort direction in the UI.
-   Use a deterministic secondary sort (such as `id`) where necessary
    for stable pagination.

### FR-10: Pagination

-   Use server-side pagination.
-   Provide page navigation and a page-size selector if appropriate.
-   Display the current result range and total count when available.
-   Reset to the first page when search, category, or page size changes.
-   Handle empty pages after an item is deleted.

## 7. Inventory Data Model

### 7.1 Table: `inventory_items`

  --------------------------------------------------------------------------------
  Column             PostgreSQL type                Required Rules
  ------------------ ----------------- --------------------- ---------------------
  `id`               `uuid`                              Yes Primary key,
                                                             generated by
                                                             `gen_random_uuid()`

  `name`             `text`                              Yes Trimmed, non-empty

  `sku`              `text`                              Yes Unique, trimmed,
                                                             non-empty

  `category`         `text`                               No Nullable

  `stock`            `integer`                           Yes Default `0`, must be
                                                             \>= 0

  `unit`             `text`                              Yes Non-empty, e.g. pcs,
                                                             box, kg

  `purchase_price`   `numeric(15,2)`                      No Nullable, must be \>=
                                                             0 when present

  `selling_price`    `numeric(15,2)`                      No Nullable, must be \>=
                                                             0 when present

  `description`      `text`                               No Nullable

  `created_at`       `timestamptz`                       Yes Default `now()`

  `updated_at`       `timestamptz`                       Yes Default `now()`,
                                                             updated on row update
  --------------------------------------------------------------------------------

### 7.2 Data rules

-   `sku` must be unique across the shared inventory.
-   Decide and consistently apply SKU case sensitivity. Recommended:
    normalize SKU to uppercase in the application and enforce uniqueness
    on the normalized value, or use a unique index on `upper(sku)`.
-   Trim `name`, `sku`, `category`, and `unit` before saving.
-   `stock` cannot be negative.
-   Prices cannot be negative.
-   `purchase_price` and `selling_price` may be null.
-   Category is free text in V1; do not create a separate
    category-management module.
-   `updated_at` must be updated automatically by a PostgreSQL trigger.

### 7.3 Suggested SQL migration

``` sql
create table public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  sku text not null check (length(trim(sku)) > 0),
  category text,
  stock integer not null default 0 check (stock >= 0),
  unit text not null check (length(trim(unit)) > 0),
  purchase_price numeric(15, 2) check (purchase_price is null or purchase_price >= 0),
  selling_price numeric(15, 2) check (selling_price is null or selling_price >= 0),
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index inventory_items_sku_unique
  on public.inventory_items (upper(trim(sku)));

create index inventory_items_name_idx
  on public.inventory_items (name);

create index inventory_items_category_idx
  on public.inventory_items (category);

create index inventory_items_updated_at_idx
  on public.inventory_items (updated_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger inventory_items_set_updated_at
before update on public.inventory_items
for each row
execute function public.set_updated_at();

alter table public.inventory_items enable row level security;

create policy "Authenticated users can read inventory"
on public.inventory_items for select
to authenticated
using (auth.uid() is not null);

create policy "Authenticated users can create inventory"
on public.inventory_items for insert
to authenticated
with check (auth.uid() is not null);

create policy "Authenticated users can update inventory"
on public.inventory_items for update
to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

create policy "Authenticated users can delete inventory"
on public.inventory_items for delete
to authenticated
using (auth.uid() is not null);
```

Apply this SQL through a versioned Supabase migration. Review and test
the migration against the target Supabase project before production use.

## 8. UI/UX Requirements

-   Interface language: Indonesian.
-   Design should be clean, modern, practical, and responsive.
-   Prioritize desktop usability while remaining functional on tablet
    and mobile.
-   Use a consistent application shell with a simple header/sidebar only
    if it improves navigation; avoid unnecessary navigation sections.
-   Inventory list is the primary screen.
-   Use clear labels and validation messages.
-   Use confirmation dialogs for destructive actions.
-   Use toast notifications for successful and failed mutations where
    appropriate.
-   Use skeletons or progress indicators for loading states.
-   Ensure keyboard accessibility, visible focus states, semantic
    labels, and sufficient color contrast.
-   Avoid decorative complexity and unnecessary dashboard charts or
    metrics.

## 9. Suggested Screens and Routes

  -----------------------------------------------------------------------
  Route                   Purpose                 Access
  ----------------------- ----------------------- -----------------------
  `/login`                Sign in                 Public

  `/inventory`            Inventory list, search, Authenticated
                          filter, sort,           
                          pagination              

  `/inventory/new`        Create item             Authenticated

  `/inventory/:id`        Item details            Authenticated

  `/inventory/:id/edit`   Edit item               Authenticated
  -----------------------------------------------------------------------

Routes may use dialogs or drawers instead of separate pages if the user
experience remains clear. Keep route behavior consistent and support
refresh/deep links.

## 10. Validation and Error Handling

-   Name: required after trimming.
-   SKU: required after trimming and unique, ignoring case.
-   Stock: integer \>= 0.
-   Unit: required after trimming.
-   Purchase price: optional, numeric \>= 0.
-   Selling price: optional, numeric \>= 0.
-   Category and description: optional.
-   Display field-level validation messages.
-   Translate known database errors (such as unique constraint
    violations) into understandable Indonesian messages.
-   Do not expose raw SQL, stack traces, access tokens, or sensitive
    configuration in UI messages.
-   Handle network failures, expired sessions, permission failures, and
    missing records.

## 11. Acceptance Criteria

V1 is acceptable when:

1.  A user can sign in and sign out.
2.  Unauthenticated users cannot access inventory routes or inventory
    data.
3.  Two different authenticated users see the same inventory records.
4.  Either authenticated user can create, view, update, and delete any
    inventory item.
5.  Duplicate SKUs are rejected even when letter casing differs.
6.  Invalid stock and price values are rejected by both UI validation
    and database constraints.
7.  Search finds items by name and SKU across the full dataset.
8.  Category filtering works with search and pagination.
9.  Sorting is performed by the database and remains stable across
    pages.
10. Pagination works and responds correctly to changes in filters.
11. Loading, empty, success, and error states are implemented.
12. RLS is enabled and verified for all CRUD operations.
13. No service-role key is included in the client bundle or repository.
14. The application works at desktop and mobile viewport sizes.

## 12. Testing

-   Unit-test validation schemas and reusable utilities.
-   Test CRUD flows against a Supabase development project.
-   Verify duplicate SKU handling, including case-insensitive
    duplicates.
-   Verify RLS behavior for authenticated and unauthenticated sessions.
-   Verify that two separate users share the same records.
-   Test combined search, category filtering, sorting, and pagination.
-   Test network errors, expired sessions, and deleting the last item on
    a page.
-   Add component or end-to-end tests for critical flows where
    practical.

## 13. Delivery

Deliver:

-   React + TypeScript + Vite application.
-   Tailwind CSS and shadcn/ui setup.
-   Supabase client and authentication flow.
-   Versioned SQL migration for schema, indexes, trigger, and RLS
    policies.
-   Inventory CRUD and list functionality.
-   Environment variable example file (without secrets).
-   README with setup, migration, and run instructions.
-   Basic automated tests for validation and critical behavior.

## 14. Open Implementation Notes

-   Use the Supabase project URL and publishable/anon key via Vite
    environment variables.
-   Do not commit `.env` files containing real credentials.
-   If public registration is not needed, disable it in Supabase Auth
    settings and provision users through the Supabase dashboard or
    invitation workflow.
-   Supabase Auth email confirmation behavior should be configured
    deliberately for the development and production environments.
-   Do not add features outside this PRD without explicit scope
    approval.
