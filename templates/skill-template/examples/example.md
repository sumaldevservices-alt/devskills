# Example Input

The skill receives a staged git diff:

```diff
- const password = req.body.password;
- const user = await db.getUser(req.body.email);
- if (user && user.password === password) {
+ const password = req.body.password;
+ const hashed = await hash(password);
+ const user = await db.getUser(req.body.email);
+ if (user && await bcrypt.compare(hashed, user.password)) {
```</# Example Output

## Findings

| Severity | Location | Finding | Suggested fix |
|----------|----------|---------|---------------|
| high | `auth.js:12:5` | Plaintext password comparison - timing attack possible | Use bcrypt.compare() with await |
| high | `auth.js:12:5` | Password stored/processed in plaintext | Hash the password before any comparison |

## Do not

- Do not skip the bcrypt import. It is required for `bcrypt.compare()`.
- Do not use `===` for password comparison. Always use timing-safe comparison.