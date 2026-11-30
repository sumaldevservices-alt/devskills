# Example: a small Node service

## Input (package.json dependencies + what the lockfile resolves)

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.0",
    "lodash": "^4.17.21"
  }
}
```

Lockfile resolves `express@4.18.2`, `jsonwebtoken@9.0.0`, `lodash@4.17.21`.
`lodash` is imported only by `src/users/pick.ts` for `_.pick`.
No advisory text is in the repo, so no CVE is claimed.

## Expected output

```text
## Dependency plan: package.json

Direct: 3    Locked: 3

### Do first
1. jsonwebtoken 9.0.0 -> latest 9.x (target unknown, not in the lockfile)
   why: auth library, stay on the current major
   risk: medium
   Check: src/auth/tokens.ts verify() and the expiry tests

### Then
2. express 4.18.2 -> latest 4.x (target unknown)
   why: framework patch, no major
   risk: low
   Check: tests/api/*.ts

### Leave
- lodash 4.17.21
  reason: one call site (src/users/pick.ts). Replace _.pick with
  destructuring instead of bumping. Do not add a lodash major in the same PR.

No versions were fetched from the network. Look up the current 9.x and 4.x
tags before opening the PR. One PR per numbered step.
```
