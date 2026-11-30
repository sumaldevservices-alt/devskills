# Example: orders list and create

## Input

```http
POST /orders
Content-Type: application/json

{ "total": 12.5, "email": "a@b.co" }

GET /orders
```

Handler returns every row, and on a bad email responds `200 { "success": false, "msg": "bad email" }`.

## Expected output

```text
## API review: orders

### Breaks
- none yet (endpoint is new). Do not ship `total` as a float.
  Money is integer `total_cents`. Floats lose cents.

### Should fix
- POST /orders  no version prefix
  Path is `/v1/orders`.
- POST /orders  failure uses 200 and `success: false`
  Return 422 `{ "error": { "code": "invalid_email", "message": "email is not valid" } }`.
- POST /orders  create is not idempotent
  Require `Idempotency-Key`. Store it and replay the original 201 on a retry.
- GET /orders  returns the full table
  Return `{ "data": [...], "next_cursor": "..." }` with `limit` default 20, max 100.

### Fine
- Collection name `orders` is a plural noun.
```
