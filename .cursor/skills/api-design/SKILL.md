---
name: api-design
description: HTTP/REST API contract design rules — resource and field naming, methods and status codes, pagination, filtering, errors, versioning, idempotency and OpenAPI — for proposing new endpoints or fields, writing an API contract between frontend and backend, or reviewing an API change in any project. Use when a feature needs a new endpoint or field, when writing api-contract.md or be_needs, or reviewing an API ("design the endpoint", "API contract", "what should BE ship").
---

# API design

**Consistency with the existing API beats every rule below.** Read the current OpenAPI/routes first and copy their casing, path style, envelope, pagination and error shape. Use these rules only where the API has no precedent.

## Resources and paths

- Nouns, plural, kebab-case paths: `/invoices`, `/invoices/{invoiceId}/lines`. Nest at most one level; beyond that use a filter (`/lines?invoiceId=`).
- Actions that are not CRUD: a sub-resource (`POST /invoices/{id}/send`), not a verb in the root path.
- Ids are opaque strings in the contract even if numeric in the DB, unless the API already uses numbers.

## Fields

- One casing everywhere (the existing one, usually camelCase in JSON). Names say the meaning and unit: `amountCents`, `dueDate`, `createdAt`, `isArchived`, `hasAttachments`.
- Dates ISO 8601 (`2026-12-10` for dates, `2026-12-10T09:30:00Z` for instants, UTC). Money as integer minor units + currency, or decimal string — whatever the API uses.
- Enums as stable UPPER_SNAKE or lowercase strings (match existing), never display text; FE translates.
- Nullable vs optional deliberately: `null` = known to be empty, absent = not requested/not applicable. Document which.
- Adding a field is safe; renaming, removing or changing a type is breaking.

## Methods and status codes

| Method | Use | Success |
|--------|-----|---------|
| GET | read, no side effects | 200 |
| POST | create / action | 201 + created body (or `Location`) / 200 / 202 async |
| PUT | full replace | 200 / 204 |
| PATCH | partial update | 200 |
| DELETE | remove | 204 |

Errors: 400 malformed/validation, 401 unauthenticated, 403 not allowed, 404 missing or not visible to the caller, 409 conflict/version mismatch, 422 business rule, 429 rate limit, 500 unexpected.

## Errors body

One shape across the API, e.g. `{ "code": "INVOICE_ALREADY_SENT", "message": "…", "details": [{ "field": "dueDate", "code": "REQUIRED" }] }`. `code` is stable and machine-readable (FE maps it to i18n); `message` is for developers, never shown raw. No stack traces, SQL or personal data.

## Collections

- Pagination as the API does it; otherwise cursor (`?limit=&cursor=` → `{ items, nextCursor }`) for feeds, offset (`?page=&pageSize=` → `{ items, total }`) for tables that need page numbers. Cap `limit`.
- Filters as query params named after fields; sorting `?sort=createdAt,-amount` from an allow-list.

## Safety and evolution

- Retryable creates accept an `Idempotency-Key` header. Concurrency-sensitive updates use a version/ETag (`If-Match`) → 409/412 on mismatch.
- Authorization is part of the contract: state which role/permission may call it and what a caller sees of other tenants (404, not 403, when existence must not leak).
- Breaking change → new field/endpoint alongside, deprecate the old, remove later; or a version as the API already does.
- Long operations: 202 + status resource to poll.

## Contract document (for FE ↔ BE)

Per endpoint: method, path, who may call it, when FE calls it, request (fields, types, required, validation), response (fields, types, nullable), errors (status + code), example JSON. Mark each `live` / `FE stub — BE must add`. The OpenAPI generated from the backend is the source of truth once shipped; FE regenerates its client and never hand-edits it.
