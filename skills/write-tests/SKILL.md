---
name: write-tests
description: Use when tests are needed or existing tests need expansion. Detects the test framework in the repository, follows existing conventions, covers edge cases, and avoids brittle mocks. Produces tests that match the project's style.
version: 1.0.0
author: DevSkills Community
license: MIT
---

# Write Tests

## Overview

Generate tests that fit the existing codebase. This skill detects the testing framework, studies existing test patterns, and produces tests that cover edge cases without over-mocking.

## When to Use

- New functions or methods need test coverage
- Bug fixes should include regression tests
- Existing tests are insufficient or brittle
- Refactoring requires test safety net
- Code review requests test additions

## Instructions

### 1. Detect the Test Framework

Look for these indicators:

| Framework | Indicators |
|-----------|------------|
| pytest | `pytest.ini`, `conftest.py`, `test_*.py` files |
| jest | `jest.config.js`, `*.test.js`, `*.spec.js` |
| vitest | `vitest.config.ts`, `*.test.ts` |
| go test | `*_test.go` files |
| rspec | `*_spec.rb` files |
| junit | `@Test` annotations, `src/test/` directory |

### 2. Study Existing Tests

Before writing, examine:
- File naming conventions (`test_foo.py` vs `foo_test.py`)
- Assertion style (pytest `assert` vs unittest `self.assertEqual`)
- Fixture patterns (pytest fixtures, beforeEach, setup methods)
- Mock usage (what's mocked vs what's real)
- Test organization (one file per module, grouped by feature)

### 3. Identify What to Test

For each function/method:
- **Happy path**: Normal expected input → expected output
- **Edge cases**: Empty input, boundary values, maximum sizes
- **Error cases**: Invalid input, missing dependencies, failures
- **State changes**: Side effects, mutations, persistence

### 4. Write the Tests

Follow these principles:
- One assertion concept per test (can have multiple asserts if testing one behavior)
- Test names describe the scenario: `test_user_login_with_invalid_password_returns_error`
- Avoid mocking what you don't own
- Prefer real implementations for internal code
- Use factories or builders for test data

## Output Format

```python
# tests/test_module.py

def test_function_name_scenario():
    """What this test verifies."""
    # Arrange
    input_data = create_test_input()
    
    # Act
    result = function_under_test(input_data)
    
    # Assert
    assert result == expected_value
```

## Do Not

- Do not mock internal functions—only mock external dependencies
- Do not write tests that pass with any implementation
- Do not copy-paste tests with only input values changed
- Do not test private methods directly—test through public API
- Do not ignore existing test helpers and fixtures
- Do not add tests that require network calls without explicit approval

## Examples

### Example: Adding Tests for a Parser

**Existing code style (pytest):**
```python
# tests/test_parser.py
import pytest
from myapp.parser import parse_config

def test_parse_config_with_valid_yaml():
    config = parse_config("key: value")
    assert config["key"] == "value"
```

**New tests to add:**
```python
def test_parse_config_with_empty_string_returns_empty_dict():
    config = parse_config("")
    assert config == {}

def test_parse_config_with_invalid_yaml_raises_error():
    with pytest.raises(ParseError):
        parse_config("key: [invalid")

def test_parse_config_preserves_nested_structure():
    yaml_input = """
    database:
      host: localhost
      port: 5432
    """
    config = parse_config(yaml_input)
    assert config["database"]["port"] == 5432
```

## Related

- systematic-debugging for understanding failures
- safe-refactor for test-driven refactoring
