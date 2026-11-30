---
name: dependency-audit
description: "Use when dependencies may be outdated or vulnerable. Reads the lockfile already in the repo and proposes a safe upgrade order. No network calls."
version: 1.0.0
author: DevSkills Community
license: MIT
---

# Dependency Audit

## Overview

Turn the manifests and lockfiles that are already in the repo into an upgrade plan. This skill does not run `npm audit`, does not phone home, and does not apply upgrades.

## When to Use

- A lockfile changed and you want to know what moved
- Someone asks which dependencies are stale or unmaintained
- You are about to bump a framework and need the order of upgrades

## Instructions

1. Find the manifest: `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `Gemfile`.
2. Read the lockfile next to it. Versions come from the lockfile, not from memory.
3. Group direct dependencies into: abandon, security-sensitive, framework, everything else.
4. Propose an order. One group per pull request. Framework first only if the rest cannot move without it.
5. Say which command the human should run. Do not run it yourself if it needs the network.

## Output

```text
## Dependency plan: <manifest>

Direct: N    Locked: N

### Do first
1. <name> <from> -> <to>  why  risk: low|medium|high
   Check: <test or call site>

### Then
2. ...

### Leave
- <name> <version>  reason

No versions were fetched from the network. Confirm the target version in the registry before opening the PR.
```

## Do not

- Do not invent a "latest" version. If the lockfile does not contain it, say the target is unknown.
- Do not upgrade everything in one diff.
- Do not run install or audit commands that hit the network unless the user asked for that command.
- Do not ignore the lockfile and trust the range in package.json.
- Do not recommend a major bump of a package that is imported in one place without naming that file.

## Example

See [examples/express-bump.md](examples/express-bump.md).
