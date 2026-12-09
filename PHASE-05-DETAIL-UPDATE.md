# Phase 05 — Item Detail & Update

## Objective

Allow users to inspect a single inventory item and update any of its fields.

## Scope

- Item detail route/view.
- Edit route/view or dialog.
- Fetch-by-ID query.
- Prefilled form.
- Update mutation.
- Missing-record handling.

## Tasks

1. Add a detail action from the inventory table.
2. Implement fetch-by-ID using the route parameter.
3. Display all item fields, including description and timestamps where useful.
4. Add an edit action.
5. Reuse the create form/schema where practical without making the form overly generic.
6. Prefill all editable values from the selected item.
7. Normalize and validate input before update.
8. Handle case-insensitive SKU uniqueness conflicts.
9. Invalidate list and detail queries after a successful update.
10. Handle deleted or unknown item IDs with a clear not-found state.

## Deliverables

- Item detail view.
- Edit form.
- Get-by-ID query hook.
- Update mutation hook.
- Not-found and error states.

## Acceptance criteria

- Users can open an item's details.
- All relevant fields are displayed correctly.
- Edit form is prefilled.
- Users can update any editable field.
- Validation matches create behavior.
- Duplicate SKU errors are handled.
- List and detail views reflect saved changes.
- Missing records do not cause an application crash.

## Handoff

Test edits to required fields, optional fields, stock, prices, and SKU. Confirm query cache refresh behavior.
