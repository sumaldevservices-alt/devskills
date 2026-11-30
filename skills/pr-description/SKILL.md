---
name: pr-description
description: Use when preparing a pull request. Reads the git diff and produces a PR title, summary of changes, risk assessment, and test plan. Focuses on what reviewers need to know.
version: 1.0.0
author: DevSkills Community
license: MIT
---

# PR Description

## Overview

Generate pull request descriptions that help reviewers understand the change quickly. This skill analyzes the git diff and produces a structured description covering what changed, why, risks, and how to test.

## When to Use

- Creating a new pull request
- Updating PR description after significant changes
- Reviewer requests clearer description
- Change is complex and needs context

## Instructions

### 1. Analyze the Diff

Run `git diff main...HEAD` (or appropriate base branch) and identify:
- Files changed and their purpose
- New functionality added
- Existing behavior modified
- Dependencies or configuration changes
- Test coverage added or modified

### 2. Determine the Change Type

| Type | Indicators |
|------|------------|
| Feature | New user-facing functionality |
| Bugfix | Fixes incorrect behavior |
| Refactor | Code structure change, no behavior change |
| Performance | Optimization without feature change |
| Security | Vulnerability fix or hardening |
| Chore | Dependencies, config, tooling |

### 3. Assess Risk

Consider:
- Does this touch authentication or authorization?
- Are there database migrations?
- Does this change API contracts?
- Is this in a critical path (payments, data integrity)?
- Are there feature flags or rollback mechanisms?

### 4. Write the Description

Use this template:

```markdown
## Summary

[1-3 sentences: what this PR does and why]

## Changes

- [Specific change 1]
- [Specific change 2]
- [Specific change 3]

## Risk Assessment

**Level**: Low / Medium / High

[Explanation of risk factors and mitigations]

## Test Plan

- [ ] [Specific test scenario 1]
- [ ] [Specific test scenario 2]
- [ ] [Edge case or error scenario]

## Notes

[Any additional context for reviewers]
```

## Do Not

- Do not describe line-by-line changes—summarize intent
- Do not include "I" or "we"—use neutral language
- Do not list every file changed—group by purpose
- Do not omit risk assessment for non-trivial changes
- Do not write test plans that say "test the feature"
- Do not include unrelated changes in the description

## Examples

### Example Input

```
diff --git a/api/auth.py b/api/auth.py
+ def validate_token(token: str) -> bool:
+     if not token:
+         return False
+     return jwt.decode(token, SECRET_KEY)
```

### Expected Output

```markdown
## Summary

Adds JWT token validation to the authentication middleware. 
This enables stateless authentication for API requests.

## Changes

- Add `validate_token()` function to decode and verify JWT tokens
- Return False for empty or invalid tokens
- Integrate validation into request middleware

## Risk Assessment

**Level**: Medium

Authentication changes affect all protected endpoints. 
The implementation uses standard JWT library. 
Recommend testing with expired tokens and malformed input.

## Test Plan

- [ ] Valid token returns True and correct user context
- [ ] Expired token returns False
- [ ] Malformed token returns False without exception
- [ ] Empty token returns False
- [ ] Request without token is rejected with 401

## Notes

SECRET_KEY must be set in environment. 
Tokens should include expiration claim.
```

## Related

- commit-message for individual commit descriptions
- secure-code-review for security-focused PRs
