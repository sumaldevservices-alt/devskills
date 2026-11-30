---
name: readme-writer
description: "Use when a repository needs a README or the current one is stale. Write it from the files that are actually in the repo. Do not describe commands or flags you have not seen."
version: 1.0.0
author: DevSkills Community
license: MIT
---

# README Writer

## Overview

Produce a README a new contributor can follow. Every command, flag, and directory you mention must exist in the repo you just read.

## When to Use

- A project has no README
- The README lists scripts or endpoints that are gone
- You are publishing a repository and the description is a stub

## Instructions

1. Read `package.json` / `pyproject.toml` / `Cargo.toml` / `go.mod` and the top-level directory listing.
2. Read the CLI or server entrypoint far enough to quote real subcommands.
3. Write only the sections in [template.md](template.md). Delete a section if the repo has nothing for it, rather than inventing content.
4. For each command block, the command must appear in `scripts`, a `bin` entry, a Makefile, or the entrypoint help text.
5. End with a "Sources" note listing the files you read. This stays in the draft so the author can check you.

## Do not

- Do not invent install steps for a package manager the repo does not use.
- Do not add badges you cannot justify from a file (license badge needs a LICENSE file, CI badge needs a workflow).
- Do not describe an API that is not in the routes or the OpenAPI file.
- Do not copy a README from a similar project.
- Do not include secrets, `.env` values, or internal hostnames.

## Example

See [examples/cli-readme.md](examples/cli-readme.md).
