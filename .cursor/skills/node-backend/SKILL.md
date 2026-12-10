---
name: node-backend
description: Modern Node.js + TypeScript backend rules for building, fixing, planning or reviewing an API service (Express, Fastify, NestJS, Hono, Koa) with any ORM (Prisma, Drizzle, TypeORM, Knex, Mongoose). Use for backend endpoints, services, database migrations, validation, auth, error handling and backend tests in a Node project ("add an endpoint", "Node BE", "API route", "migration", "review backend").
---

# Node backend

The project's framework, libraries and layout win: detect them from `package.json` and the neighbor module, and mirror them. Never introduce a second framework, validator, ORM, logger or test runner. These rules say *what good looks like* in whatever the project already uses.

## Detect first

- Framework: `fastify` | `express` | `@nestjs/core` | `hono` | `koa`. Validator: `zod` | `@sinclair/typebox` | `class-validator` | `joi` | `valibot`. ORM: `prisma` | `drizzle-orm` | `typeorm` | `knex` | `mongoose`. Tests: `vitest` | `jest` (+ `supertest` / `fastify.inject` / `@nestjs/testing`). Logger: `pino` | `winston` | Nest `Logger`.
- Module type (`"type": "module"` or CJS), `tsconfig` strictness, path aliases, Node version (`engines`, `.nvmrc`).
- The layering of the closest neighbor feature (route/controller → service → repository/data access). Copy it.

## Request boundary

- Validate every input (body, params, query, headers you read) with the project's schema library at the route; the handler receives typed, parsed data. Reject unknown fields where the project does.
- Response shape typed and, when the project generates OpenAPI from schemas, declared on the route so the spec and the FE client stay true. Never return ORM entities raw: map to the response DTO (no password hashes, internal ids or other tenants' data).
- Limits: body size, pagination (`limit` capped, cursor or offset as the neighbor does), sort fields from an allow-list.

## Auth and data access

- Every handler checks authentication and authorization explicitly (role/permission and ownership: the record's tenant/owner equals the caller's). Scope queries by tenant in the query itself, not after fetching.
- Parameterized queries only; no string-built SQL or `$where`-style dynamic code.
- Secrets from validated config (env parsed once at boot with the schema library); never in code, logs or error messages.

## Errors

- Throw typed domain errors (not found, conflict, forbidden, validation) from services; one central handler maps them to HTTP status + a stable error code body. No `try/catch` that only logs and rethrows, no swallowed errors, no stack traces or SQL in responses.
- 400 validation, 401 unauthenticated, 403 forbidden, 404 not found (also for records of another tenant), 409 conflict, 422 business rule, 500 unexpected.

## Async and reliability

- `async/await` throughout; no floating promises (`@typescript-eslint/no-floating-promises`), no blocking sync I/O on a request path.
- Outbound HTTP/DB calls have timeouts (`AbortSignal.timeout`) and bounded retries only for idempotent operations.
- Multi-write operations run in one transaction. Retryable POSTs accept an idempotency key when the neighbor does.
- Avoid N+1: include/join or batch; add an index in the migration for every new filter/sort column.
- Graceful shutdown and health endpoints stay as the project has them.

## Database changes

- Only through the project's migration tool (`prisma migrate dev --create-only`, `drizzle-kit generate`, TypeORM/Knex migrations). Never edit an applied migration; add a new one.
- Breaking changes use expand → migrate → contract (add nullable column, backfill, then enforce) so old and new code both run during deploy.
- Review the generated SQL before calling it done.

## Logging and privacy

- Structured logs via the project logger with request id; redact auth headers, tokens and personal data (names, e-mails, national IDs). Log ids, not people.

## Tests

- Per endpoint: one happy path and the key failure (validation, forbidden or not found) through the framework's in-process request (`fastify.inject`, `supertest`, Nest testing module). Business rules: unit tests on the service.
- Use the project's test DB approach (testcontainers, a test schema, or mocked repository) as the neighbor does. Fixtures carry the fields the rule depends on.
- A test that fails without the change.

## API contract

- When FE consumes the endpoint: the OpenAPI/schema output is the contract. Keep names, casing and error codes consistent with existing endpoints; after the change the FE client is regenerated, not hand-edited.

## Checks (typical; the profile's list wins)

`npx tsc --noEmit` · `npx eslint <files>` · `npx vitest run <files>` or `npx jest <files>` · the migration tool's status/validate command · `npm run build` when the service is bundled.
