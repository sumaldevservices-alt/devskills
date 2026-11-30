# Contributing to DevSkills

Thanks for wanting to add or improve a skill.

## Adding a skill

1. Create `skills/<kebab-name>/SKILL.md` with frontmatter:

   ```yaml
   ---
   name: my-skill
   description: "Use when X. Produces Y in two sentences. Includes triggers for A and B."
   ---
   ```

2. Keep `SKILL.md` under ~200 lines. Put long checklists in `checklist.md` and link them.

3. Add `examples/<realistic-input>.md` with input and expected output.

4. Add "Do not" rules. They are how agents avoid common mistakes.

5. Run:

   ```bash
   devskills lint
   npm test
   ```

6. Open a PR.

## Skill quality checklist

- [ ] `description` is 20-500 chars and contains a "Use when" trigger.
- [ ] `name` matches the folder name exactly.
- [ ] Instructions are concrete, not generic advice.
- [ ] Every checklist item has a concrete fix in mind.
- [ ] Examples contain a real input, not a placeholder.
- [ ] No network calls or data exfiltration unless documented.
- [ ] No "do not" instructions missing for known failure modes.

## CLI work

- TypeScript, Node 18+, commander + picocolors only.
- `list`, `install <name>|--all> [--global]`, `lint [path]`, `new <name>`.
- Exit code 1 on lint failure; tests cover the happy paths and the failure paths.

## Commits

Conventional commits:

```
feat(skills): add secure-code-review
fix(cli): handle missing skills dir
```

## Good first issues

- Add `refactor-legacy-code` skill.
- Add `frontend-component-qa` skill.
- Add `docker-debugging` skill.
- Add `feature-spec-writer` skill.
- Add `release-notes-writer` skill.

## Code of conduct

Be kind. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
