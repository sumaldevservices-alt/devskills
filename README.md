# DevSkills

A curated collection of Agent Skills for software developers, plus a small CLI to install and validate them.

DevSkills turns senior-engineer judgement into reusable, well-scoped instructions that AI coding agents load on demand. Each skill lives in a folder with a `SKILL.md` (YAML frontmatter with `name` and a `description` that says when to use it) and optionally checklists, examples, and templates.

## Why

AI agents review diffs, write tests, debug, and refactor with inconsistent depth. DevSkills packages the workflows experienced teams already run — security review, TDD, refactoring, debugging — into skills an agent can actually follow, with explicit "do not" rules and worked examples.

## Install

```bash
npm install -g devskills
```

## Quick start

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

## The skills

| Skill | When to use |
|-------|-------------|
| `secure-code-review` | Reviewing code for injection, authz, secrets, SSRF, unsafe deserialization |
| `write-tests` | Adding or expanding tests for any module |
| `pr-description` | Writing PR titles, summaries, risk notes, and test plans |
| `commit-message` | Generating conventional-commit messages from staged changes |
| `systematic-debugging` | Debugging with a reproduce-isolate-hypothesize-verify loop |
| `safe-refactor` | Restructuring with small steps and green tests between steps |
| `api-design-review` | Reviewing API naming, versioning, errors, pagination, idempotency |
| `dependency-audit` | Auditing outdated or vulnerable dependencies safely |
| `incident-postmortem` | Writing blameless postmortem timelines and action items |
| `readme-writer` | Generating READMEs from the actual codebase |

## How skills work

- `SKILL.md` starts with YAML frontmatter:
  ```yaml
  ---
  name: secure-code-review
  description: "Use when reviewing code for security vulnerabilities. ..."
  ---
  ```
- The agent reads the `description` to decide whether to load the skill at all, so triggers matter.
- Long checklists and templates live next to `SKILL.md` and are referenced.
- Every skill ships an `examples/` folder with a realistic input and expected output.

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

## License

MIT — see [LICENSE](LICENSE).
