---
name: secure-code-review
description: "Use when reviewing code for injection, authz, secrets, SSRF, or deserialization vulnerabilities. Run on every PR touching backend, data access, or authentication code. Outputs findings by severity with file:line and a suggested fix. Include 'Do not' rules to prevent common mistakes."
---

# Secure Code Review

Run this checklist when reviewing any code that handles authentication, data access, user input, or external services.

## Checklist

### 1. Injection

- [ ] No unsanitized string interpolation in SQL queries.
- [ ] No `eval`, `exec`, or dynamic code execution.
- [ ] All shell commands use argument array, not string concatenation.

### 2. Authorization

- [ ] Every endpoint checks the user is authorized for the requested resource.
- [ ] Direct object IDs from the request are never trusted.

### 3. Secrets

- [ ] No hardcoded secrets, API keys, or credentials.
- [ ] Secrets come from environment variables or secret managers.

### 4. SSRF

- [ ] URLs from user input are validated against a domain allowlist.
- [ ] Internal services (localhost, 169.254.169.254) are blocked.

### 5. Unsafe Deserialization

- [ ] JSON deserialization is used, never pickle/marshal for untrusted data.
- [ ] File uploads validate MIME type and extension.

## Output format

```markdown
## Findings

| Severity | Location | Finding | Suggested fix |
|----------|----------|---------|---------------|
| high | `file.ts:42:3` | SQL injection via string interpolation | Use parameterized queries with `$1, $2` |
```

## Do not

- Do not skip the checklist if the codebase uses a framework you know. Always verify the framework does the check for you.
- Do not mark a finding as "info" if a fix is straightforward. Use the lowest severity the project's policy allows.
- Do not suggest "add validation" without pointing to the exact line that needs it.