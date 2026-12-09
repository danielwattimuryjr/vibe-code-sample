# Execution Prompts — Inventory Management App

Dokumen ini berisi prompt siap pakai untuk mengeksekusi setiap fase implementasi aplikasi Inventory Management.

## Aturan utama

1. Eksekusi fase secara berurutan, mulai dari Phase 00 sampai Phase 07.
2. Sebelum bekerja, baca `AGENTS.md`, `PRD.md`, `IMPLEMENTATION_PLAN.md`, dan dokumen fase yang sedang dikerjakan.
3. Kerjakan hanya fase yang diminta. Jangan mengimplementasikan fase berikutnya lebih awal.
4. Wajib menjalankan test dan quality checks sebelum menyatakan fase selesai.
5. Jangan mengklaim test berhasil jika command belum benar-benar dijalankan.
6. Jika test gagal, perbaiki penyebabnya dan jalankan ulang.
7. Jika ada acceptance criteria yang belum terpenuhi, nyatakan fase belum selesai.
8. Jangan menghapus atau menimpa perubahan yang sudah ada tanpa alasan dan persetujuan.
9. Jangan pernah mengekspos Supabase Service Role Key ke frontend.
10. Setelah implementasi selesai, wajib berikan command `git add` dan `git commit` yang spesifik dan sesuai perubahan.

---

# 1. General Execution Prompt

Gunakan prompt ini sebagai instruksi utama untuk setiap fase.

```text
You are a senior full-stack engineer working on the Inventory Management App.

Your task is to implement the requested implementation phase based on the project's documentation.

## 1. Read Project Documentation

Before making any changes, read and understand:

- AGENTS.md
- PRD.md
- inventory-implementation/IMPLEMENTATION_PLAN.md
- The requested phase document

Follow the requirements and conventions defined in these documents.

## 2. Inspect the Existing Project

Before implementation:

- Inspect the current project structure.
- Inspect package.json and the existing dependencies.
- Identify the package manager from the existing lockfile.
- Inspect the current Git status.
- Understand existing implementations before modifying them.
- Preserve existing user changes.

Do not blindly overwrite existing files or configurations.

## 3. Implementation Scope

Implement ONLY the requested phase.

- Follow its scope and acceptance criteria.
- Do not implement features belonging to future phases.
- Avoid unnecessary abstractions and premature optimization.
- Follow the existing project architecture.
- Use real Supabase integration where required.
- Do not replace real integrations with mock data just to make tests pass.

If a requirement is unclear or conflicts with existing documentation, explain the conflict before making a potentially destructive decision.

## 4. Mandatory Testing

Testing is REQUIRED before declaring the phase complete.

First, inspect available scripts in package.json.

Run the applicable checks:

- Lint
- TypeScript type checking
- Unit tests
- Integration tests, where applicable
- Production build

Add or update tests for the functionality introduced in this phase.

Verify every acceptance criterion in the phase document.

If a check fails:

1. Identify the root cause.
2. Fix the implementation or test.
3. Run the failed check again.
4. Run the relevant regression checks.

Do not:

- Skip tests without explaining why.
- Claim tests passed without executing them.
- Hide failing tests.
- Disable lint or TypeScript rules to bypass errors.
- Mark incomplete acceptance criteria as completed.

If external services or credentials are unavailable, clearly distinguish between:
- Checks that were successfully executed.
- Checks that could not be executed.
- Checks that require manual verification.

## 5. Git Safety and Commit Instructions

Before finishing:

- Inspect `git status`.
- Inspect `git diff`.
- Identify all files created, modified, and deleted.
- Do not include unrelated user changes.

DO NOT execute any of the following automatically:

- git add
- git commit
- git reset
- git checkout
- git clean

Unless the user explicitly asks you to execute them.

Instead, provide the exact commands for the user to review and execute.

The git add command MUST use explicit file paths.

Do not use:
- git add .
- git add -A
- git commit -am

Use conventional commit messages:

feat(phase-NN): short imperative description

For configuration or setup-only changes:

chore(phase-NN): short imperative description

For test-only changes:

test(phase-NN): short imperative description

## 6. Required Final Report

At the end of the implementation, provide this report:

### Phase Status
COMPLETE or INCOMPLETE

### Implementation Summary
Explain what was implemented.

### Files Changed
List the created, modified, and deleted files.

### Testing Results
For every executed check, provide:
- Exact command
- PASS or FAIL
- Relevant output or explanation

### Acceptance Criteria
List each acceptance criterion and whether it was verified.

### Known Issues / Blockers
List anything incomplete, unverified, or requiring manual action.

### Git Commands
Provide exact commands:

git add <explicit-file-paths>
git commit -m "<conventional-commit-message>"

The paths must match the actual changes. Do not use placeholders if the exact paths are available.

### Next Step
State whether the project is ready for the next phase.

A phase can only be marked COMPLETE when its acceptance criteria have been verified and all applicable mandatory checks have passed.
```

---

# 2. Phase Execution Prompts

Append the General Execution Prompt above, then use one of the following prompts.

## Phase 00 — Project Setup

```text
Execute Phase 00: Project Setup.

Read:
inventory-implementation/PHASE-00-PROJECT-SETUP.md

Implement the project foundation according to the phase documentation.

Focus on:

- React + TypeScript + Vite
- Tailwind CSS
- shadcn/ui
- React Router
- TanStack Query
- Supabase JavaScript client
- React Hook Form
- Zod
- Project folder structure
- Environment variable configuration
- npm scripts
- Git ignore configuration

Requirements:

- Follow the existing package manager and lockfile.
- Create a safe .env.example.
- Never commit actual environment secrets.
- Ensure the application starts successfully.
- Do not implement authentication or inventory features yet.

Mandatory verification:

- Run lint.
- Run TypeScript type checking.
- Run production build.
- Verify the development server starts.

Suggested commit:

chore(phase-00): set up React application foundation
```

## Phase 01 — Supabase Foundation & Authentication

```text
Execute Phase 01: Supabase Foundation & Authentication.

Read:
inventory-implementation/PHASE-01-SUPABASE-AUTH.md

Implement:

- Supabase client configuration.
- PostgreSQL migration for the inventory schema.
- Database constraints and indexes.
- SKU uniqueness enforcement.
- updated_at trigger.
- Row Level Security policies.
- Supabase email/password authentication.
- Login and logout functionality.
- Authentication session handling.
- Protected application routes.

Important business rules:

- This is a shared inventory application.
- All authenticated users access the same inventory records.
- All authenticated users have equal permissions.
- Do not introduce user-specific inventory ownership.
- Do not add user_id filtering.
- Unauthenticated users must not be able to access inventory data.
- Never expose the Supabase Service Role Key.

Mandatory verification:

- Test authentication flow.
- Verify protected routes.
- Verify database RLS policies.
- Verify two different authenticated users can access the same inventory.
- Verify unauthenticated access is denied.
- Run lint, type checking, tests, and production build.

Do not claim remote Supabase migration was applied unless it was actually executed and verified.

Suggested commit:

feat(phase-01): add Supabase authentication and RLS
```

## Phase 02 — Inventory Domain

```text
Execute Phase 02: Inventory Domain.

Read:
inventory-implementation/PHASE-02-INVENTORY-DOMAIN.md

Implement the inventory domain foundation.

Expected scope:

- Inventory TypeScript types.
- Inventory Zod schemas.
- Form validation rules.
- Data normalization.
- Supabase inventory data access layer.
- TanStack Query key definitions.
- Reusable domain utilities.

Inventory fields:

- id
- name
- sku
- category
- stock
- unit
- purchase_price
- selling_price
- description
- created_at
- updated_at

Requirements:

- Follow the database schema from the PRD.
- SKU must be unique.
- Name, SKU, stock, and unit are required.
- Stock must be a valid non-negative integer.
- Optional prices must be valid non-negative values.
- Keep validation consistent between forms and data access.

Mandatory verification:

- Add unit tests for validation.
- Test required fields.
- Test invalid stock values.
- Test invalid prices.
- Test SKU normalization.
- Run lint, type checking, tests, and production build.

Do not implement inventory pages yet.

Suggested commit:

feat(phase-02): add inventory domain and validation
```

## Phase 03 — Inventory List

```text
Execute Phase 03: Inventory List.

Read:
inventory-implementation/PHASE-03-INVENTORY-LIST.md

Implement the inventory listing experience.

Expected scope:

- Inventory table.
- Supabase-backed data fetching.
- Search by item name and SKU.
- Category filtering.
- Sorting.
- Pagination.
- Loading state.
- Empty state.
- Error state.
- Responsive layout.

Requirements:

- Use TanStack Query.
- Prefer server-side search, filtering, sorting, and pagination.
- Avoid fetching the entire inventory just to filter it locally.
- Use Indonesian UI labels.
- Follow the established shadcn/ui design system.
- Ensure query state behaves correctly when filters change.
- Keep the implementation consistent with the inventory domain.

Mandatory verification:

- Test inventory data fetching.
- Test search by name.
- Test search by SKU.
- Test category filtering.
- Test sorting.
- Test pagination.
- Test loading, empty, and error states.
- Run lint, type checking, tests, and production build.

Do not implement create, edit, or delete functionality yet.

Suggested commit:

feat(phase-03): add searchable inventory list
```

## Phase 04 — Create Inventory Item

```text
Execute Phase 04: Create Inventory Item.

Read:
inventory-implementation/PHASE-04-CREATE-ITEM.md

Implement inventory item creation.

Expected scope:

- Create inventory form.
- React Hook Form integration.
- Zod validation.
- Supabase insert operation.
- Pending submission state.
- Success feedback.
- Error feedback.
- Duplicate SKU handling.
- Inventory query invalidation after successful creation.

Requirements:

- Follow the inventory schema.
- Required fields must be validated.
- Optional fields must be handled correctly.
- Prevent accidental duplicate submissions.
- Display understandable Indonesian validation messages.
- Handle database constraint errors gracefully.

Mandatory verification:

- Test valid submission.
- Test missing required fields.
- Test invalid stock.
- Test invalid prices.
- Test duplicate SKU.
- Verify successful creation appears in the inventory list.
- Run lint, type checking, tests, and production build.

Do not implement edit or delete functionality yet.

Suggested commit:

feat(phase-04): add inventory item creation
```

## Phase 05 — Inventory Detail & Update

```text
Execute Phase 05: Inventory Detail & Update.

Read:
inventory-implementation/PHASE-05-DETAIL-UPDATE.md

Implement:

- Inventory detail page.
- Inventory detail data fetching.
- Edit inventory form.
- Form pre-population.
- Supabase update operation.
- Pending state.
- Success and error feedback.
- Not-found handling.
- Query invalidation after successful updates.

Requirements:

- Use the existing inventory validation schema.
- Do not duplicate validation rules unnecessarily.
- Preserve the inventory ID.
- Correctly handle updated_at.
- Ensure updated values are reflected in the detail page and inventory list.
- Handle missing or deleted records gracefully.

Mandatory verification:

- Test loading inventory detail.
- Test missing inventory item.
- Test valid update.
- Test invalid form data.
- Test duplicate SKU when changing SKU.
- Verify updated data appears in the inventory list.
- Run lint, type checking, tests, and production build.

Suggested commit:

feat(phase-05): add inventory detail and editing
```

## Phase 06 — Delete Inventory Item

```text
Execute Phase 06: Delete Inventory Item.

Read:
inventory-implementation/PHASE-06-DELETE-ITEM.md

Implement inventory deletion.

Expected scope:

- Delete action.
- Confirmation dialog.
- Supabase delete operation.
- Pending deletion state.
- Success feedback.
- Error feedback.
- TanStack Query invalidation.
- Handling of pagination edge cases.

Requirements:

- Deletion must require explicit confirmation.
- Prevent repeated deletion requests.
- Handle database errors gracefully.
- Ensure deleted items disappear from the inventory list.
- Handle deletion when the user is viewing the last item on the current page.
- Do not introduce soft deletion unless explicitly required by the documentation.

Mandatory verification:

- Test confirmation dialog.
- Test cancel action.
- Test successful deletion.
- Test deletion failure.
- Verify deleted items no longer appear.
- Test pagination after deletion.
- Run lint, type checking, tests, and production build.

Suggested commit:

feat(phase-06): add confirmed inventory deletion
```

## Phase 07 — Quality Assurance & Handover

```text
Execute Phase 07: Quality Assurance & Handover.

Read:
inventory-implementation/PHASE-07-QUALITY-HANDOVER.md

Perform a complete quality review of the application.

Do not assume earlier phases are correct simply because they were marked complete.

Review:

- Authentication.
- Session handling.
- Protected routes.
- Shared inventory access.
- Database schema.
- RLS policies.
- Inventory listing.
- Search.
- Filtering.
- Sorting.
- Pagination.
- Create functionality.
- Detail functionality.
- Update functionality.
- Delete functionality.
- Loading states.
- Empty states.
- Error states.
- Responsive behavior.
- Accessibility.
- Environment variable safety.

Mandatory verification:

- Run all available unit tests.
- Run integration tests where configured.
- Run lint.
- Run TypeScript type checking.
- Run production build.
- Verify all critical acceptance criteria.
- Perform end-to-end testing where possible.
- Verify shared inventory behavior with two authenticated users.
- Verify unauthenticated access is blocked.

Documentation:

- Update README.md.
- Document local development setup.
- Document required environment variables.
- Document Supabase setup and migration instructions.
- Document how to provision users.
- Document available scripts.
- Document known limitations.

Do not mark the project complete if critical functionality or security requirements remain unverified.

Suggested commit:

chore(phase-07): finalize quality checks and handover
```

---

# 3. Required Final Report Template

Every phase must end with this report.

```text
# Implementation Report

## 1. Phase
Phase NN — [Phase Name]

## 2. Status
[COMPLETE / INCOMPLETE]

## 3. Implementation Summary
- ...
- ...
- ...

## 4. Files Changed

Created:
- ...

Modified:
- ...

Deleted:
- ...

## 5. Test Results

| Check | Command | Result |
|---|---|---|
| Lint | ... | PASS / FAIL |
| Type Check | ... | PASS / FAIL |
| Unit Tests | ... | PASS / FAIL |
| Integration Tests | ... | PASS / FAIL / N/A |
| Production Build | ... | PASS / FAIL |

Include relevant output and explain any skipped checks.

## 6. Acceptance Criteria

| Acceptance Criterion | Result | Evidence |
|---|---|---|
| ... | PASS / FAIL | ... |

## 7. Known Issues / Blockers
- ...

## 8. Git Commands

Review the actual changed files and provide exact commands.

Example only:

git add src/path/to/file.ts src/path/to/another-file.ts
git commit -m "feat(phase-NN): short imperative description"

Do not use broad staging commands.

## 9. Next Step

[READY FOR NEXT PHASE / NOT READY]

Explain why.
```

---

# 4. How to Use

For each phase:

1. Open Codex or Claude Code at the project root.
2. Send the General Execution Prompt.
3. Send the prompt for the requested phase.
4. Review the implementation and test report.
5. Review the suggested Git commands.
6. Execute Git commands only after reviewing the changes.
7. Proceed to the next phase only when the current phase is COMPLETE.

**Important:** A successful build alone does not mean a phase is complete. The phase must pass its applicable tests and acceptance criteria.