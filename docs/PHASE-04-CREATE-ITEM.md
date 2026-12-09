# Phase 04 — Create Inventory Item

## Objective

Allow an authenticated user to add an item to the shared inventory.

## Scope

- Create item entry point from inventory list.
- Create form.
- Client-side validation.
- Supabase insert mutation.
- Success and error feedback.

## Tasks

1. Add a clearly visible “Tambah Barang” action.
2. Build the create form using React Hook Form and the Phase 02 Zod schema.
3. Include name, SKU, category, stock, unit, purchase price, selling price, and description.
4. Set stock default to zero.
5. Trim text and normalize SKU before submission.
6. Convert empty optional numeric fields to `null`.
7. Prevent multiple submissions while pending.
8. Handle duplicate SKU errors with an Indonesian field-level or form-level message.
9. On success, close/reset the form and invalidate relevant inventory queries.
10. Preserve entered values when submission fails.

## Deliverables

- Create item form/page or dialog.
- Create mutation hook.
- Success and failure feedback.

## Acceptance criteria

- Authenticated users can create an item.
- Required and numeric validation works.
- Duplicate SKU is rejected, including casing differences.
- Database constraints remain effective if client validation is bypassed.
- Successful creation appears in the inventory list.
- Failed submission preserves user input.
- Submit action cannot be accidentally triggered multiple times.

## Handoff

Verify creating an item and then finding it through search, category filter, and pagination.
