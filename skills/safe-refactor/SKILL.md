---
name: safe-refactor
description: Use when refactoring code. Ensures changes are made in small steps with tests passing between each step. Guarantees no behavior change unless explicitly intended.
version: 1.0.0
author: DevSkills Community
license: MIT
---

# Safe Refactor

## Overview

Refactor code without breaking it. This skill enforces a disciplined approach: small steps, tests green between each step, and no behavior changes unless explicitly planned.

## When to Use

- Code needs restructuring for readability
- Duplicated code should be consolidated
- Function or class is too large
- Naming doesn't reflect current purpose
- Preparing code for a new feature
- Technical debt reduction

## The Rules

### 1. Tests Must Pass

Before starting:
```bash
# Run the relevant tests
pytest tests/test_module.py -v

# All tests must pass before refactoring begins
```

If tests fail, fix them first or write them. Do not refactor untested code.

### 2. One Change at a Time

Each refactoring step should be:
- Small enough to understand completely
- Verifiable by running tests
- Committable independently

**Good steps:**
- Rename a variable
- Extract a function
- Move a method to another class
- Inline a variable

**Bad steps:**
- "Clean up the module" (too vague)
- Rename + extract + move (too many changes)

### 3. No Behavior Changes

Refactoring changes structure, not behavior.

**Allowed:**
- Moving code
- Renaming for clarity
- Extracting functions
- Simplifying conditionals

**Not allowed without explicit approval:**
- Changing return values
- Modifying error handling
- Altering algorithm logic
- Adding or removing features

### 4. Commit Between Steps

Each successful step gets a commit:
```
refactor(module): extract validation logic

Move input validation from process_order() to validate_order().
No behavior change.
```

This creates a safety net. If a later step fails, you can revert to the last good state.

## The Process

### Step 1: Identify the Target

What specific improvement are you making?
- "Extract the validation logic into a separate function"
- "Rename `data` to `user_input` for clarity"
- "Move database queries to the repository class"

### Step 2: Write a Test (if needed)

If the code isn't tested, write a characterization test first:
```python
def test_current_behavior():
    """Captures current behavior before refactoring."""
    result = function_to_refactor(known_input)
    assert result == current_output
```

### Step 3: Make the Change

Make the smallest change that moves toward the goal.

### Step 4: Run Tests

```bash
pytest tests/test_module.py -v
```

All tests must pass. If not, undo the change and try a smaller step.

### Step 5: Commit

```bash
git add -A
git commit -m "refactor(scope): description of this step"
```

### Step 6: Repeat

Continue until the refactoring goal is achieved.

## Common Refactorings

### Extract Function

**Before:**
```python
def process_order(order):
    if not order.items:
        raise ValueError("empty order")
    if order.total < 0:
        raise ValueError("negative total")
    # ... rest of processing
```

**After:**
```python
def process_order(order):
    validate_order(order)
    # ... rest of processing

def validate_order(order):
    if not order.items:
        raise ValueError("empty order")
    if order.total < 0:
        raise ValueError("negative total")
```

### Rename for Clarity

**Before:**
```python
def calc(d, t):
    return d * t
```

**After:**
```python
def calculate_total(price, quantity):
    return price * quantity
```

## Do Not

- Do not refactor without tests
- Do not make multiple changes in one step
- Do not change behavior while refactoring
- Do not skip the commit between steps
- Do not refactor code you don't understand
- Do not "improve" code beyond the stated goal

## Example

A full session (extract validation, rerun tests, commit) is in [examples/extract-validation.md](examples/extract-validation.md).

## Related

- write-tests for adding test coverage
- systematic-debugging if refactoring reveals bugs
- commit-message for commit message format
