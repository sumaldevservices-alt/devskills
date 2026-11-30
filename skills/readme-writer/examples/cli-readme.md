# Example: a repo that only has list and lint

## Input (files actually read)

package.json:

```json
{
  "name": "acme-skills",
  "description": "Install team skills into Claude Code",
  "license": "Apache-2.0",
  "bin": { "acme-skills": "./dist/cli.js" },
  "scripts": { "test": "vitest run" }
}
```

`src/cli.ts` registers two commands: `list` and `lint [path]`.
There is no LICENSE file on disk. There is no CI workflow.

## Expected output

```markdown
# acme-skills

Install team skills into Claude Code.

## Install

Not documented. package.json has a bin entry but no publish or install instructions.

## Usage

```bash
acme-skills list
acme-skills lint [path]
```

`list` prints the skills. `lint` checks SKILL.md files under the given path.

## Commands

| Command | What it does |
|---------|----------------|
| list | Print available skills |
| lint [path] | Validate SKILL.md files |

## Development

```bash
npm test
```

Runs `vitest run`.

## License

package.json says Apache-2.0, but there is no LICENSE file in the repo. Do not add a badge until that file exists.
```

Sources: package.json, src/cli.ts, directory listing (no LICENSE, no .github/workflows).
