---
name: security-check
description: Focused security review of a diff or feature in a web app (frontend + Node/TS backend) — authorization and tenant scoping, injection, XSS, CSRF, SSRF, secrets, personal data, file upload, dependencies. Use when reviewing a change that touches auth, endpoints, user input, files, external calls or personal data, or when asked "is this secure", "security review", "check for vulnerabilities".
---

# Security check

Review what the change touches, trace untrusted input from where it enters to where it is used, and report only what you traced. Findings: `severity (critical|high|medium|low) | file:line | what an attacker does | fix`. Unsure → a question, never a claim.

## Walk the diff

1. **Entry points**: new or changed routes, handlers, message consumers, file uploads, webhooks, URL/query params read by the FE.
2. **Authorization** (most common real bug):
   - Every handler checks authentication and the right permission/role.
   - Object-level: the record belongs to the caller's tenant/owner, checked in the query (`where: { id, tenantId }`), not after loading. Test with another tenant's id → 404.
   - No trust in client-sent role, tenant, price, owner or status fields; mass assignment blocked (only allow-listed fields written).
3. **Injection**: parameterized queries/ORM only; no string-built SQL, `$where`, raw Mongo operators from input; no `eval`, `new Function`, `child_process` with input; path traversal on file paths (`path.resolve` + prefix check).
4. **XSS (FE)**: no user data via `v-html` / `dangerouslySetInnerHTML` / `innerHTML`; URLs from input checked for `javascript:`; sanitize with the project's sanitizer if HTML is truly needed.
5. **CSRF / CORS**: cookie-auth state-changing requests have CSRF protection or SameSite; CORS allow-list, never `*` with credentials.
6. **SSRF**: server-side fetch of a user-supplied URL is allow-listed (host, scheme), no internal IPs/metadata endpoints.
7. **Secrets**: none in code, config committed, logs, error messages, FE bundle or URLs. Config from env.
8. **Personal data (GDPR/AVG)**: minimum fields in responses (no password hashes, internal notes, other users' data); no personal data in logs, URLs, analytics, error messages or test fixtures; retention/deletion paths respected.
9. **Files**: type checked by content not extension, size limit, stored outside web root or with a non-guessable key, served with `Content-Disposition` and correct type.
10. **Abuse**: rate limits on login, OTP, invite, export and expensive endpoints; pagination caps; no user enumeration in login/reset messages.
11. **Tokens and sessions**: short-lived, verified signature and expiry, logout/rotation works; no tokens in localStorage when the app uses httpOnly cookies.
12. **Dependencies**: a new dependency is maintained, needed, and `npm audit` shows no high/critical for it.

## Report

Critical/high first. End with one line: what you did not check (runtime config, infra, dependencies' code, the other repo).
