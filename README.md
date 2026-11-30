# DevSkills

[![npm version](https://img.shields.io/npm/v/devskills.svg)](https://www.npmjs.com/package/devskills)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/node.js-18+-green.svg)](https://nodejs.org/)

A curated collection of Agent Skills for software developers, plus a small CLI to install and validate them.

DevSkills turns senior-engineer judgement into reusable, well-scoped instructions that AI coding agents load on demand. Each skill lives in a folder with a `SKILL.md` (YAML frontmatter with `name` and a `description` that says when to use it) and optionally checklists, examples, and templates.

## Why

AI agents review diffs, write tests, debug, and refactor with inconsistent depth. DevSkills packages the workflows experienced teams already run — security review, TDD, refactoring, debugging — into skills an agent can actually follow, with explicit "do not" rules and worked examples.

### The Problem We Solve

| Before | After |
|--------|-------|
| Agents give generic advice like "add validation" | Agents provide concrete fixes at specific line numbers |
| Reviews miss security, performance, and accessibility issues | Systematic checklists cover all critical areas |
| Code quality varies by agent and prompt | Consistent, vetted expertise embedded in reusable skills |

## Installation

```bash
npm install -g devskills
```

## Quick Start

```bash
# List all available skills
devskills list

# Install one skill into the current project (.claude/skills/)
devskills install secure-code-review

# Install every skill
devskills install --all

# Install into your home directory instead of the project
devskills install --all --global

# Validate skills (exits 1 on failure)
devskills lint
```

## Available Skills

| Skill | Category | When to Use |
|-------|----------|-------------|
| [`secure-code-review`](./skills/secure-code-review) | Security | Reviewing code for injection, authz, secrets, SSRF, or deserialization vulnerabilities |
| [`write-tests`](./skills/write-tests) | Testing | Adding or expanding tests for any module |
| [`pr-description`](./skills/pr-description) | Documentation | Writing PR titles, summaries, risk notes, and test plans |
| [`commit-message`](./skills/commit-message) | Git | Generating conventional-commit messages from staged changes |
| [`systematic-debugging`](./skills/systematic-debugging) | Debugging | Debugging with a reproduce-isolate-hypothesize-verify loop |
| [`safe-refactor`](./skills/safe-refactor) | Refactoring | Restructuring with small steps and green tests between steps |
| [`api-design-review`](./skills/api-design-review) | Architecture | Reviewing API naming, versioning, errors, pagination, idempotency |
| [`dependency-audit`](./skills/dependency-audit) | Dependencies | Auditing outdated or vulnerable dependencies safely |
| [`incident-postmortem`](./skills/incident-postmortem) | Operations | Writing blameless postmortem timelines and action items |
| [`readme-writer`](./skills/readme-writer) | Documentation | Generating READMEs from the actual codebase |

## How Skills Work

```
.claude/
└── skills/
    └── secure-code-review/
        ├── SKILL.md      # Main skill file with YAML frontmatter
        ├── examples/     # Real inputs and expected outputs
        └── checklist.md  # Long checklists (optional)
```

- `SKILL.md` starts with YAML frontmatter:
  ```yaml
  ---
  name: secure-code-review
  description: "Use when reviewing code for security vulnerabilities..."
  ---
  ```
- The agent reads the `description` to decide whether to load the skill at all, so triggers matter.
- Long checklists and templates live next to `SKILL.md` and are referenced.
- Every skill ships an `examples/` folder with a realistic input and expected output.

## Usage Stories

### Security Review

```
# When an agent says:
"Add input validation"

# With a skill, it says:
"In `src/auth.ts:42:3`, change string interpolation to parameterized query.
In `src/userController.ts:15:8`, add JWT validation before proceeding."
```

### Safe Refactoring

```bash
# Install the skill
devskills install safe-refactor

# The agent follows a structured approach:
# 1. Run existing tests to establish baseline
# 2. Make atomic change
# 3. Verify tests still pass
# 4. Repeat
```

## Development

```bash
git clone https://github.com/sumaldevservices-alt/devskills.git
cd devskills
npm install
npm run dev list
npm test
npm run build
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Roadmap

- [ ] Extend skill coverage to 20+ essential workflows
- [ ] Add integration examples for VS Code, Cursor, and other IDEs
- [ ] Create skill templates for common domains (React, Django, Go)
- [ ] Add community skill rating and feedback system

## Community

- **Star this repo** if DevSkills helps you
- **Share your favorite skills** in issues
- **Report missing workflows** - what skill should we add?

## License

MIT — see [LICENSE](LICENSE).
