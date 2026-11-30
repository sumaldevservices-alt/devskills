---
name: api-design-review
description: "Use when reviewing a new or changed HTTP API: resource naming, versioning, error shapes, pagination, and idempotency. Flags contract breaks before they ship."
version: 1.0.0
author: DevSkills Community
license: MIT
---

# API Design Review

## Overview

Review an HTTP API change against a short contract checklist. The output is a list of findings a reviewer can act on, not a style essay.

## When to Use

- A pull request adds or changes a public endpoint
- A client and server are about to share a new response shape
- Someone proposes a breaking change to an existing path or field

## Instructions

1. Read the route, request schema, and response schema. Ignore unrelated files.
2. Check each item in [checklist.md](checklist.md).
3. For every miss, record method + path, the rule, and a concrete replacement.
4. Call out anything that removes or renames a field clients already receive. That is a break, not a nit.

## Output

```text
## API review: <area>

### Breaks
- POST /v1/orders  renames `total_cents` to `total`
  Keep `total_cents`. Add `total` only as a new optional field.

### Should fix
- GET /v1/orders  page is an unbounded offset
  Use `?cursor=` and return `{ data, next_cursor }`.

### Fine
- Errors use `{ error: { code, message } }` with 422 for validation.
```

## Do not

- Do not approve a rename of a shipped field without a version bump or a deprecation window.
- Do not suggest "make it RESTful" without naming the path and the verb.
- Do not invent fields that the handlers do not return.
- Do not treat pagination, idempotency, and errors as optional on write endpoints.

## Example

See [examples/orders-api.md](examples/orders-api.md).
