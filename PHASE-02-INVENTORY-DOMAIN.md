# Phase 02 — Inventory Domain Foundation

## Objective

Establish the inventory TypeScript model, form validation rules, and a reusable Supabase data-access layer before building the UI workflows.

## Scope

- Inventory entity and form types.
- Zod validation schemas.
- SKU normalization.
- Supabase query/service functions.
- TanStack Query key conventions and shared query helpers.

## Tasks

1. Define the `InventoryItem` type aligned with the database schema.
2. Define create and update input types separately from database record types.
3. Create Zod schemas for required and optional fields.
4. Trim text fields before submission.
5. Normalize SKU consistently (recommended uppercase).
6. Ensure stock is a non-negative integer.
7. Ensure optional prices are null or non-negative numeric values.
8. Implement focused data-access functions for list, get-by-id, create, update, and delete.
9. Keep database access out of presentational components.
10. Define stable TanStack Query keys that include all list parameters.
11. Map known Supabase constraint errors, especially duplicate SKU, to useful application errors.

## Deliverables

- Inventory domain types.
- Create/update Zod schemas.
- SKU and input normalization utilities.
- Inventory service/data-access module.
- Query key definitions.

## Acceptance criteria

- Types match the SQL schema.
- Empty required strings and whitespace-only values fail validation.
- Negative stock, fractional stock, and negative prices fail validation.
- Empty optional prices are handled consistently as `null`.
- SKU normalization is consistent between create and update.
- Duplicate SKU database errors can be recognized and translated.
- Service functions return typed results and handle errors explicitly.

## Out of scope

- Inventory screens and forms.
- Category management.
- Stock movement logic.

## Handoff

Provide a short description of the domain types, validation behavior, service function signatures, and query-key convention.
