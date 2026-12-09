# Phase 06 — Delete Inventory Item

## Objective

Allow users to delete an item safely, with explicit confirmation.

## Scope

- Delete action in the list and/or detail view.
- Confirmation dialog.
- Supabase delete mutation.
- Cache invalidation and pagination edge cases.

## Tasks

1. Add a delete action for each item.
2. Open a confirmation dialog before deletion.
3. Display the item name and SKU in the confirmation.
4. Disable confirmation while the delete mutation is pending.
5. Execute delete through the inventory service.
6. On success, close the dialog and invalidate relevant queries.
7. If the current page becomes empty after deletion, navigate to the previous valid page where possible.
8. On failure, keep the item visible and show an error.

## Deliverables

- Delete confirmation dialog.
- Delete mutation hook.
- Correct list/detail cache behavior.

## Acceptance criteria

- Deletion cannot happen from a single accidental click.
- Confirmation clearly identifies the target item.
- Cancel leaves the item unchanged.
- Confirm deletes the selected item.
- Deleted item disappears from the list.
- Errors do not falsely report success.
- Pagination remains valid after deleting the last item on a page.

## Handoff

Verify cancel, successful deletion, deletion failure, and deleting the only item on the last page.
