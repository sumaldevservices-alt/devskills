<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:2563eb,100:06b6d4&height=220&section=header&text=DevSkills&fontSize=78&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=Senior-engineer%20judgement%2C%20packaged%20for%20AI%20coding%20agents&descSize=18&descAlignY=58" alt="DevSkills" width="100%"/>

<a href="https://github.com/sumaldevservices-alt/devskills">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1100&color=2563EB&center=true&vCenter=true&width=720&height=44&lines=Stop+getting+%22add+validation%22+as+a+code+review.;Concrete+fixes.+Exact+lines.+Every+time.;Security+%C2%B7+Tests+%C2%B7+Debugging+%C2%B7+Refactoring;One+command%3A+npm+install+-g+devskills" alt="Typing animation" />
</a>

<br/>

[![npm version](https://img.shields.io/npm/v/devskills.svg?style=for-the-badge&logo=npm&color=cb3837)](https://www.npmjs.com/package/devskills)
[![npm downloads](https://img.shields.io/npm/dm/devskills.svg?style=for-the-badge&color=2563eb)](https://www.npmjs.com/package/devskills)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/node.js-18+-339933.svg?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

[![GitHub stars](https://img.shields.io/github/stars/sumaldevservices-alt/devskills?style=flat-square&logo=github)](https://github.com/sumaldevservices-alt/devskills/stargazers)
[![Issues](https://img.shields.io/github/issues/sumaldevservices-alt/devskills?style=flat-square)](https://github.com/sumaldevservices-alt/devskills/issues)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)

**[Quick Start](#-quick-start)** &nbsp;•&nbsp; **[Skills](#-available-skills)** &nbsp;•&nbsp; **[How It Works](#-how-it-works)** &nbsp;•&nbsp; **[Write Your Own](#-write-your-own-skill)** &nbsp;•&nbsp; **[Contributing](#-contributing)**

</div>

---

## ✨ What is DevSkills?

**DevSkills is a curated library of Agent Skills for software developers, plus a small CLI to install and validate them.**

AI agents review diffs, write tests, debug and refactor with wildly inconsistent depth. DevSkills packages the workflows experienced teams already run, such as security review, TDD, refactoring and debugging, into skills an agent can actually follow, with explicit **"do not" rules** and **worked examples**.

Each skill is just a folder with a `SKILL.md`. The agent loads it **only when the task matches**, so you get senior-level process without bloating every prompt.

## 🎯 The Problem We Solve

| 😕 Before | 🚀 After |
|-----------|----------|
| Agents say "add validation" and stop | Agents give concrete fixes at specific line numbers |
| Reviews miss security, performance and accessibility issues | Systematic checklists cover every critical area |
| Quality changes with the agent and the prompt | Consistent, vetted expertise in reusable skills |
| You re-explain your team's process every session | Install once, the agent follows it every time |

### See the difference

```diff
- Agent: "You should add input validation."

+ Agent: "In `src/auth.ts:42:3`, replace the string-interpolated query with a
+         parameterized query. In `src/userController.ts:15:8`, verify the JWT
+         before proceeding."
```

---

## ⚡ Quick Start

```bash
# 1. Install the CLI
npm install -g devskills

# 2. See what's available
devskills list

# 3. Add a skill to the current project  ->  .claude/skills/
devskills install secure-code-review

# 4. ...or grab everything
devskills install --all

# 5. ...or install into your home directory instead of the project
devskills install --all --global

# 6. Validate skills (exits with code 1 on failure)
devskills lint
```

That's it. Your agent now picks the right skill automatically based on what you ask it to do.

### CLI Reference

| Command | What it does |
|---------|--------------|
| `devskills list` | Show every available skill |
| `devskills install <skill>` | Install one skill into `.claude/skills/` |
| `devskills install --all` | Install every skill |
| `devskills install ... --global` | Install into your home directory instead of the project |
| `devskills lint` | Validate skills, exits `1` on failure (CI-friendly) |

---

## 🧰 Available Skills

| | Skill | Category | Use it when | Try asking your agent |
|---|-------|----------|-------------|-----------------------|
| 🔐 | [`secure-code-review`](./skills/secure-code-review) | Security | Reviewing code for injection, authz, secrets, SSRF or deserialization bugs | *"Security review this diff"* |
| 🧪 | [`write-tests`](./skills/write-tests) | Testing | Adding or expanding tests for any module | *"Write tests for `src/billing.ts`"* |
| 📝 | [`pr-description`](./skills/pr-description) | Documentation | Writing PR titles, summaries, risk notes and test plans | *"Write the PR description"* |
| 💬 | [`commit-message`](./skills/commit-message) | Git | Generating conventional-commit messages from staged changes | *"Commit message for my staged changes"* |
| 🐞 | [`systematic-debugging`](./skills/systematic-debugging) | Debugging | Debugging with a reproduce, isolate, hypothesize, verify loop | *"This test is flaky, help me debug it"* |
| 🧹 | [`safe-refactor`](./skills/safe-refactor) | Refactoring | Restructuring in small steps with green tests between each step | *"Refactor this module safely"* |
| 🧭 | [`api-design-review`](./skills/api-design-review) | Architecture | Reviewing API naming, versioning, errors, pagination and idempotency | *"Review this API design"* |
| 📦 | [`dependency-audit`](./skills/dependency-audit) | Dependencies | Auditing outdated or vulnerable dependencies safely | *"Audit our dependencies"* |
| 🚨 | [`incident-postmortem`](./skills/incident-postmortem) | Operations | Writing blameless postmortem timelines and action items | *"Write a postmortem for yesterday's outage"* |
| 📖 | [`readme-writer`](./skills/readme-writer) | Documentation | Generating READMEs from the actual codebase | *"Write a README for this repo"* |

---

## 🧠 How It Works

```mermaid
flowchart LR
    A["💬 You give the agent a task"] --> B["🔎 Agent reads each skill's description"]
    B --> C{"Does a skill match?"}
    C -- "Yes" --> D["📂 Loads SKILL.md + checklists"]
    C -- "No" --> E["Works as usual"]
    D --> F["✅ Follows the process, avoids the listed don'ts"]
    F --> G["🎯 Concrete, line-level output"]
```

**Why this design?**

- **Triggers matter.** The agent reads only the `description` to decide whether to load a skill, so every description says *when* to use it.
- **Loaded on demand.** Nothing is injected until the task matches, so your context stays lean.
- **Progressive detail.** Long checklists and templates live next to `SKILL.md` and are referenced only when needed.
- **Proven by examples.** Every skill ships an `examples/` folder with a realistic input and the expected output.

### Anatomy of a skill

```
.claude/
└── skills/
    └── secure-code-review/
        ├── SKILL.md        # Frontmatter + the process the agent follows
        ├── checklist.md    # Long checklists (optional)
        └── examples/       # Realistic input + expected output
```

```yaml
---
name: secure-code-review
description: "Use when reviewing code for security vulnerabilities..."
---
```

---

## 🎬 Usage Stories

### 🔐 Security review

```text
Before:  "Add input validation"
After:   "In src/auth.ts:42:3, change string interpolation to a parameterized query.
          In src/userController.ts:15:8, add JWT validation before proceeding."
```

### 🧹 Safe refactoring

```bash
devskills install safe-refactor
```

The agent then works in a tight loop instead of one risky big-bang rewrite:

1. Run the existing tests to establish a baseline
2. Make one atomic change
3. Verify the tests still pass
4. Repeat

### 🐞 Systematic debugging

```bash
devskills install systematic-debugging
```

Instead of guessing, the agent follows **reproduce → isolate → hypothesize → verify**, so you get a root cause rather than a lucky patch.

---

## 🛠️ Write Your Own Skill

Got a team workflow worth automating? A skill is one folder and one file.

```bash
mkdir -p skills/my-skill/examples
```

```markdown
---
name: my-skill
description: "Use when <the exact situation that should trigger this skill>."
---

# My Skill

## When to use
- <situation 1>
- <situation 2>

## Process
1. <step>
2. <step>

## Do not
- <the mistake agents usually make here>

## Output format
<what a good result looks like>
```

**What makes a skill good**

- ✅ A **specific `description`** that says when to use it (this is how the agent finds it)
- ✅ Explicit **"do not" rules** for the mistakes agents actually make
- ✅ A realistic **`examples/`** input and expected output
- ✅ Long checklists in separate files, not crammed into `SKILL.md`

Then validate it:

```bash
devskills lint
```

### Use `lint` in CI

Because `devskills lint` exits with code `1` on failure, it drops straight into a pipeline:

```yaml
# .github/workflows/skills.yml
name: Validate skills
on: [push, pull_request]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm install -g devskills
      - run: devskills lint
```

---

## ❓ FAQ

<details>
<summary><b>Do skills run code on my machine?</b></summary>
<br/>
No. A skill is a set of instructions (Markdown) that the agent reads. The CLI only copies those folders into place and validates them.
</details>

<details>
<summary><b>Project install or global install?</b></summary>
<br/>
Use the default (project) install when you want the skills versioned with a repo and shared with your team. Use <code>--global</code> to make them available in every project on your machine.
</details>

<details>
<summary><b>Can I edit an installed skill?</b></summary>
<br/>
Yes. Skills are plain files. Tweak the process or add your team's own "do not" rules, then run <code>devskills lint</code> to make sure it is still valid.
</details>

<details>
<summary><b>Does this replace human code review?</b></summary>
<br/>
No. It makes the agent's first pass deeper and more consistent, so human reviewers can spend their time on design and intent.
</details>

---

## 👩‍💻 Development

```bash
git clone https://github.com/sumaldevservices-alt/devskills.git
cd devskills
npm install
npm run dev list
npm test
npm run build
```

## 🤝 Contributing

Contributions are very welcome, whether it is a new skill, a better example or a fix to an existing checklist. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

## 🗺️ Roadmap

- [ ] Extend skill coverage to 20+ essential workflows
- [ ] Add integration examples for VS Code, Cursor and other IDEs
- [ ] Create skill templates for common domains (React, Django, Go)
- [ ] Add a community skill rating and feedback system

## 🌟 Community

- ⭐ **Star this repo** if DevSkills helps you
- 💡 **Share your favorite skills** in [issues](https://github.com/sumaldevservices-alt/devskills/issues)
- 🧩 **Report missing workflows**: tell us which skill we should add next

<div align="center">

### Contributors

<a href="https://github.com/sumaldevservices-alt/devskills/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=sumaldevservices-alt/devskills" alt="Contributors" />
</a>

### Star History

<a href="https://star-history.com/#sumaldevservices-alt/devskills&Date">
  <img src="https://api.star-history.com/svg?repos=sumaldevservices-alt/devskills&type=Date" alt="Star History Chart" width="600" />
</a>

## 📄 License

MIT. See [LICENSE](LICENSE).

<br/>

**Built so your AI agent reviews like a senior engineer.**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:2563eb,100:06b6d4&height=120&section=footer" alt="" width="100%"/>

</div>
