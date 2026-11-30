# API contract checklist

## Naming

- Collections are plural nouns: `/v1/orders`, not `/v1/getOrders`.
- Verbs live in the HTTP method. `POST /v1/orders/{id}/cancel` is acceptable for an action that is not CRUD.
- Fields are `snake_case` or `camelCase` consistently inside one API, never mixed.
- Booleans read as predicates: `is_paid`, not `paid_flag`.

## Versioning

- The version is in the path (`/v1`) or a vendor media type, and it is the same on every new route.
- Removing a field, changing a type, or tightening a required input is a new version.
- Additive optional fields do not need a new version.

## Errors

- One shape for every 4xx and 5xx: `{ "error": { "code": "order_not_found", "message": "..." } }`.
- `code` is stable and machine-readable. `message` can change.
- 400 means the client sent garbage. 404 means the resource is missing. 409 means a conflict. 422 means the body parsed but failed a rule.
- Do not return 200 with `{ "success": false }`.

## Pagination

- List endpoints paginate. No unbounded arrays.
- Cursor pagination: request `?cursor=&limit=`, response `{ "data": [], "next_cursor": null }`.
- `limit` has a default (20) and a max (100).
- Offset pagination is a finding unless the collection is known to stay small and ordered by a stable key.

## Idempotency

- `PUT` replaces the resource. Sending it twice leaves the same state.
- `DELETE` of a missing resource is 404 or 204, and a second call does not 500.
- `POST` that creates has an `Idempotency-Key` header, or a natural unique key the server enforces.
- Retried payment, email, or webhook calls must not double-charge or double-send.
