# SQL Injection Example

## Input

```sql
// bad.ts
const userId = req.query.user_id;
const users = await db.query(`SELECT * FROM users WHERE id = ${userId}`);
```

## Output

```markdown
## Findings

| Severity | Location | Finding | Suggested fix |
|----------|----------|---------|---------------|
| high | `bad.ts:3:23` | SQL injection via template literal | Use parameterized query: `SELECT * FROM users WHERE id = ?` |
```

## Do not

- Do not suggest escaping alone; use parameterized queries.