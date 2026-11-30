---
name: systematic-debugging
description: Use when debugging issues. Follows a structured methodology: reproduce, isolate, hypothesize, verify. Never makes changes until the root cause is confirmed through evidence.
version: 1.0.0
author: DevSkills Community
license: MIT
---

# Systematic Debugging

## Overview

A disciplined approach to finding and fixing bugs. This skill prevents the common trap of making random changes until something works. Every fix is based on confirmed understanding of the root cause.

## When to Use

- Bug reports with unclear cause
- Intermittent failures
- "It works on my machine" issues
- Performance problems
- Regressions after changes
- Any bug where the fix isn't obvious

## The Method

### 1. Reproduce

Before anything else, reproduce the bug reliably.

**Questions to answer:**
- What are the exact steps to trigger the bug?
- What is the expected behavior?
- What is the actual behavior?
- Does it happen every time or intermittently?
- What environment (OS, version, config) shows the bug?

**If you cannot reproduce:**
- Ask for more details (logs, environment, steps)
- Check if it's environment-specific
- Look for similar reported issues

### 2. Isolate

Narrow down where the bug occurs.

**Techniques:**
- Binary search: disable half the code, see if bug remains
- Add logging at key points to trace execution
- Check recent changes with `git log` and `git bisect`
- Simplify: remove code until bug disappears, then add back

**Questions to answer:**
- Which component contains the bug?
- What inputs trigger it?
- What state is required?

### 3. Hypothesize

Form a specific, testable theory.

**Good hypothesis:**
> "The bug occurs because `parse_date()` doesn't handle timezone offsets, so dates in PST are shifted by 8 hours."

**Bad hypothesis:**
> "Something is wrong with the date handling."

**For each hypothesis, identify:**
- What evidence would confirm it?
- What evidence would refute it?

### 4. Verify

Test the hypothesis before making changes.

**Verification methods:**
- Add a failing test that demonstrates the bug
- Add logging to confirm the hypothesis
- Temporarily modify code to test the theory
- Check the actual values at runtime

**Only proceed to fix when:**
- The hypothesis is confirmed by evidence
- You can explain why the bug occurs
- You know what change will fix it

### 5. Fix

Make the minimal change that addresses the root cause.

**After fixing:**
- Verify the original bug is fixed
- Verify no new bugs were introduced
- Add a test to prevent regression

## Output Format

When documenting a debugging session:

```markdown
## Bug: [Brief description]

### Reproduction
- Steps: [numbered steps]
- Expected: [what should happen]
- Actual: [what happens]

### Isolation
- Location: [file:function or component]
- Trigger: [specific input or condition]

### Root Cause
[Explanation of why the bug occurs]

### Fix
[Description of the change]

### Verification
- [ ] Original bug no longer occurs
- [ ] Related functionality still works
- [ ] Test added for regression
```

## Do Not

- Do not make changes before understanding the root cause
- Do not fix multiple things at once
- Do not assume the first hypothesis is correct
- Do not skip reproduction—"it should work" is not verification
- Do not remove error handling to "make it work"
- Do not debug in production without a rollback plan

## Example

### Bug Report
"Users in California see yesterday's date on their dashboard."

### Debugging Session

**Reproduction:**
- Set system timezone to America/Los_Angeles
- Load dashboard
- Date shows previous day

**Isolation:**
- `format_date()` function in `utils/dates.py`
- Input: `2024-01-15T00:00:00Z` (midnight UTC)
- Output: `2024-01-14` (previous day in PST)

**Hypothesis:**
The function converts to local time but the date is stored as UTC midnight, which is still the previous day in US timezones.

**Verification:**
```python
>>> from datetime import datetime
>>> utc = datetime(2024, 1, 15, 0, 0, tzinfo=timezone.utc)
>>> pst = utc.astimezone(ZoneInfo("America/Los_Angeles"))
>>> pst.date()
datetime.date(2024, 1, 14)  # Confirmed: previous day
```

**Root Cause:**
Dates stored as UTC midnight are displayed as the previous day in timezones behind UTC.

**Fix:**
Store dates as date-only (no time component) or use noon UTC to avoid timezone boundary issues.

## Related

- write-tests for regression test patterns
- incident-postmortem for production incidents
