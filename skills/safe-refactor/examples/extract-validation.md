# Example: extract validation from create_user

## Input

`users/create.py` mixes validation with persistence. Tests in `tests/test_users.py` already pass (12 passed).

```python
def create_user(data):
    if not data.get("email"):
        raise ValueError("email required")
    if "@" not in data["email"]:
        raise ValueError("invalid email")
    user = User(**data)
    db.save(user)
    return user
```

## Expected output

One commit, no behavior change. `create_user` calls the extracted function and does nothing else differently.

```python
def create_user(data):
    validate_user_data(data)
    user = User(**data)
    db.save(user)
    return user

def validate_user_data(data):
    if not data.get("email"):
        raise ValueError("email required")
    if "@" not in data["email"]:
        raise ValueError("invalid email")
```

Checks before the commit:

```text
pytest tests/test_users.py -v
# 12 passed
git commit -m "refactor(users): extract validate_user_data function"
```

If the test count drops, the step is reverted. Validation rules are not tightened in this commit.
