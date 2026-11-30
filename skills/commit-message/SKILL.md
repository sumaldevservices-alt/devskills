---
name: commit-message
description: Use when committing changes. Generates conventional-commit style messages from staged changes. Focuses on the "why" not the "what" and follows project conventions.
version: 1.0.0
author: DevSkills Community
license: MIT
---

# Commit Message

## Overview

Generate clear, conventional commit messages from staged changes. This skill analyzes the diff and produces messages that explain the purpose of the change.

## When to Use

- Staging changes are ready to commit
- Commit message needs to follow conventional commits
- Multiple files changed and need a cohesive message
- Amending a commit with a better message

## Instructions

### 1. Analyze Staged Changes

Run `git diff --cached` and identify:
- What files changed
- What the change accomplishes
- Whether this is a feature, fix, refactor, or other type

### 2. Determine the Type

| Type | When to Use |
|------|-------------|
| feat | New feature for users |
| fix | Bug fix |
| refactor | Code change without feature or fix |
| perf | Performance improvement |
| test | Adding or fixing tests |
| docs | Documentation only |
| chore | Build, config, dependencies |
| style | Formatting, no code change |

### 3. Determine the Scope

Scope is the area of the codebase affected:
- `auth` for authentication changes
- `api` for API endpoint changes
- `db` for database changes
- `ui` for user interface changes
- Omit scope if change is broad or unclear

### 4. Write the Message

Format:
```
<type>(<scope>): <subject>

<body>

<footer>
```

Rules:
- Subject: imperative mood, lowercase, no period, max 50 chars
- Body: explain why, wrap at 72 chars
- Footer: breaking changes, issue references

## Output Format

```
feat(auth): add JWT token validation

Implement stateless authentication using JWT tokens.
This replaces session-based auth for API endpoints.

Closes #123
```

## Do Not

- Do not describe what the code does—explain why the change exists
- Do not use past tense ("added", "fixed")—use imperative ("add", "fix")
- Do not include file names in the subject line
- Do not write messages longer than 72 characters in the subject
- Do not combine unrelated changes in one commit message
- Do not use generic messages like "update code" or "fix bug"

## Examples

### Example: Bug Fix

**Staged changes:**
```diff
- return user.password == password
+ return bcrypt.checkpw(password, user.password_hash)
```

**Commit message:**
```
fix(auth): compare passwords using bcrypt

Direct string comparison was vulnerable to timing attacks
and didn't support the hashed passwords in the database.

The bcrypt check is constant-time and handles the hash format.
```

### Example: New Feature

**Staged changes:**
```diff
+ def export_users_csv():
+     users = User.query.all()
+     return generate_csv(users)
```

**Commit message:**
```
feat(users): add CSV export endpoint

Users need to export user data for compliance reporting.
The endpoint returns all users in CSV format.

Rate limited to 10 requests per hour per user.
```

## Conventional Commit Reference

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

Types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert

## Related

- pr-description for pull request summaries
- safe-refactor for refactoring commit patterns
