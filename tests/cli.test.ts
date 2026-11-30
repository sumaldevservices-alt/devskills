import { mkdtemp, readFile, rm, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { parseFrontmatter } from "../src/frontmatter.js";
import { formatSkillList, loadSkills } from "../src/skills.js";
import { countErrors, formatReport, lintFile, lintPath } from "../src/lint.js";
import { formatInstallResult, installSkills } from "../src/install.js";
import { scaffoldSkill, titleFrom } from "../src/scaffold.js";

const VALID = (name: string, description: string, body = "See [examples/ex.md](examples/ex.md).") =>
  `---\nname: ${name}\ndescription: "${description}"\n---\n\n# ${name}\n\n${body}\n`;

const TRIGGER = "Use when reviewing a pull request for security issues in the diff.";

let dir: string;

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), "devskills-"));
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true });
});

async function skill(name: string, content: string): Promise<string> {
  const folder = join(dir, name);
  await mkdir(join(folder, "examples"), { recursive: true });
  await writeFile(join(folder, "examples", "ex.md"), "# Example\n");
  const file = join(folder, "SKILL.md");
  await writeFile(file, content);
  return file;
}

describe("parseFrontmatter", () => {
  it("reads name and description and strips quotes", () => {
    const doc = parseFrontmatter('---\nname: demo\ndescription: "Use when testing."\n---\n\nbody\n');
    expect(doc.frontmatter).toEqual({ name: "demo", description: "Use when testing." });
    expect(doc.body).toContain("body");
  });

  it("rejects a missing opening fence", () => {
    expect(() => parseFrontmatter("name: demo\n")).toThrow(/frontmatter/);
  });

  it("rejects an unclosed fence", () => {
    expect(() => parseFrontmatter("---\nname: demo\n")).toThrow(/closing/);
  });
});

describe("lint", () => {
  it("accepts a valid skill", async () => {
    const file = await skill("demo", VALID("demo", TRIGGER));
    const report = await lintFile(file);
    expect(report.findings).toEqual([]);
  });

  it("reports a name that does not match the folder", async () => {
    const file = await skill("demo", VALID("other", TRIGGER));
    const report = await lintFile(file);
    expect(report.findings.map((f) => f.message).join(" ")).toMatch(/does not match/);
  });

  it("reports a short description with no trigger", async () => {
    const file = await skill("demo", VALID("demo", "too short"));
    const messages = (await lintFile(file)).findings.map((f) => f.message).join(" ");
    expect(messages).toMatch(/too short/);
    expect(messages).toMatch(/trigger/);
  });

  it("reports a description past 500 characters", async () => {
    const file = await skill("demo", VALID("demo", `${TRIGGER} ${"x".repeat(500)}`));
    expect((await lintFile(file)).findings.map((f) => f.message).join(" ")).toMatch(/too long/);
  });

  it("reports a missing description", async () => {
    const file = await skill("demo", "---\nname: demo\n---\n\n# demo\n");
    expect((await lintFile(file)).findings.map((f) => f.message).join(" ")).toMatch(
      /Missing 'description'/,
    );
  });

  it("reports a skill longer than 200 lines", async () => {
    const file = await skill("demo", `${VALID("demo", TRIGGER)}\n${"line\n".repeat(210)}`);
    expect((await lintFile(file)).findings.map((f) => f.message).join(" ")).toMatch(/too long/);
  });

  it("reports a relative link to a missing file", async () => {
    const file = await skill("demo", VALID("demo", TRIGGER, "See [gone](examples/missing.md)."));
    expect((await lintFile(file)).findings.map((f) => f.message).join(" ")).toMatch(/Broken/);
  });

  it("ignores absolute http links", async () => {
    const file = await skill("demo", VALID("demo", TRIGGER, "See [site](https://example.com)."));
    expect((await lintFile(file)).findings).toEqual([]);
  });

  it("reports an unreadable path", async () => {
    const report = await lintFile(join(dir, "nope.md"));
    expect(report.findings[0]?.message).toMatch(/Cannot read/);
  });

  it("lints every skill folder in a directory and counts errors", async () => {
    await skill("good", VALID("good", TRIGGER));
    await skill("bad", VALID("wrong-name", TRIGGER));
    const reports = await lintPath(dir);
    expect(reports).toHaveLength(2);
    expect(countErrors(reports)).toBe(1);
  });

  it("fails when the directory does not exist", async () => {
    await expect(lintPath(join(dir, "missing"))).rejects.toThrow(/no such file|Cannot read directory/);
  });
});

describe("loadSkills", () => {
  it("returns parsed skills and skips junk folders", async () => {
    await skill("b-skill", VALID("b-skill", TRIGGER));
    await skill("a-skill", VALID("a-skill", TRIGGER));
    await mkdir(join(dir, "notes"));
    const skills = await loadSkills(dir);
    expect(skills.map((s) => s.name)).toEqual(["a-skill", "b-skill"]);
    expect(formatSkillList(skills)).toContain("Available Skills (2)");
  });

  it("is empty for a missing directory", async () => {
    expect(await loadSkills(join(dir, "nope"))).toEqual([]);
    expect(formatSkillList([])).toMatch(/No skills found/);
  });
});

describe("installSkills", () => {
  it("copies requested skills and refuses unknown names", async () => {
    await skill("demo", VALID("demo", TRIGGER));
    const project = join(dir, "proj");
    await mkdir(project);

    const result = await installSkills({
      skillsDir: dir,
      names: ["demo"],
      all: false,
      global: false,
      force: false,
      projectDir: project,
    });
    expect(result.installed).toEqual(["demo"]);
    const copied = await readFile(join(project, ".claude", "skills", "demo", "SKILL.md"), "utf-8");
    expect(copied).toContain("name: demo");

    const again = await installSkills({
      skillsDir: dir,
      names: ["demo"],
      all: false,
      global: false,
      force: false,
      projectDir: project,
    });
    expect(again.skipped).toEqual(["demo"]);
    expect(again.installed).toEqual([]);

    await expect(
      installSkills({
        skillsDir: dir,
        names: ["nope"],
        all: false,
        global: false,
        force: false,
        projectDir: project,
      }),
    ).rejects.toThrow(/Unknown skill/);
  });

  it("installs everything with --all and overwrites with --force", async () => {
    await skill("one", VALID("one", TRIGGER));
    await skill("two", VALID("two", TRIGGER));
    const project = join(dir, "proj");
    const first = await installSkills({
      skillsDir: dir,
      names: [],
      all: true,
      global: false,
      force: false,
      projectDir: project,
    });
    expect(first.installed.sort()).toEqual(["one", "two"]);

    const forced = await installSkills({
      skillsDir: dir,
      names: ["one"],
      all: false,
      global: false,
      force: true,
      projectDir: project,
    });
    expect(forced.installed).toEqual(["one"]);
  });

  it("installs to global directory when --global is used", async () => {
    const unique = `global-test-${Date.now()}`;
    await skill(unique, VALID(unique, TRIGGER));
    const result = await installSkills({
      skillsDir: dir,
      names: [unique],
      all: false,
      global: true,
      force: false,
      projectDir: dir,
    });
    expect(result.installed).toEqual([unique]);
    expect(result.targetDir).toContain(".claude/skills");
  });

  it("reports installed and skipped in formatInstallResult", () => {
    expect(formatInstallResult({ installed: ["a"], skipped: [], targetDir: "/x" })).toContain(
      "installed a",
    );
    expect(formatInstallResult({ installed: [], skipped: ["b"], targetDir: "/x" })).toContain(
      "skipped b",
    );
    expect(formatInstallResult({ installed: [], skipped: ["b"], targetDir: "/x" })).toContain(
      "Nothing installed",
    );
  });

  it("rejects an empty selection", async () => {
    await expect(
      installSkills({
        skillsDir: dir,
        names: [],
        all: false,
        global: false,
        force: false,
        projectDir: dir,
      }),
    ).rejects.toThrow(/No skill names/);
  });

  it("lints a SKILL.md file directly at the target path", async () => {
    const file = await skill("lint-test", VALID("lint-test", TRIGGER));
    const reports = await lintPath(file);
    expect(reports).toHaveLength(1);
    expect(reports[0].findings).toEqual([]);
  });

  it("reports 'No SKILL.md files found' when the directory is empty", async () => {
    const reports = await lintPath(dir);
    expect(formatReport(reports)).toContain("No SKILL.md files found");
  });

  it("formatReport shows valid files and summary", () => {
    const valid = { file: "/x/demo/SKILL.md", findings: [] };
    expect(formatReport([valid])).toContain("file(s) valid");
    const withError = { file: "/x/demo/SKILL.md", findings: [{ level: "error" as const, message: "oops" }] };
    expect(formatReport([withError])).toContain("error(s)");
  });
});

describe("scaffoldSkill", () => {
  it("creates a skill from the template with the name filled in", async () => {
    const template = join(dir, "template");
    await mkdir(join(template, "examples"), { recursive: true });
    await writeFile(
      join(template, "SKILL.md"),
      '---\nname: skill-name\ndescription: "Use when scaffolding."\n---\n\n# Skill Title\n',
    );
    await writeFile(join(template, "examples", "example.md"), "# Example\n");

    const skillsDir = join(dir, "skills");
    await mkdir(skillsDir, { recursive: true });

    const destination = await scaffoldSkill("my-skill", skillsDir, template);
    const written = await readFile(join(destination, "SKILL.md"), "utf-8");
    expect(written).toContain("name: my-skill");
    expect(written).toContain("# My Skill");
    expect(written).not.toContain("skill-name");
  });

  it("rejects bad names and existing folders", async () => {
    const template = join(dir, "template");
    await mkdir(template);
    await writeFile(join(template, "SKILL.md"), "---\nname: skill-name\n---\n");
    const skillsDir = join(dir, "skills");
    await mkdir(skillsDir, { recursive: true });

    await expect(scaffoldSkill("Bad Name", skillsDir, template)).rejects.toThrow(/Invalid/);
    await scaffoldSkill("ok", skillsDir, template);
    await expect(scaffoldSkill("ok", skillsDir, template)).rejects.toThrow(/already exists/);
  });

  it("uses the bundled template directory by default", async () => {
    const skillsDir = join(dir, "skills");
    await mkdir(skillsDir, { recursive: true });
    const created = await scaffoldSkill("auto-skill", skillsDir);
    expect(created).toMatch(/auto-skill$/);
    const content = await readFile(join(created, "SKILL.md"), "utf-8");
    expect(content).toContain("name: auto-skill");
  });

  it("handles the titleFrom helper for different name formats", () => {
    expect(titleFrom("single")).toBe("Single");
    expect(titleFrom("multi-part")).toBe("Multi Part");
    expect(titleFrom("a-b-c")).toBe("A B C");
  });
});