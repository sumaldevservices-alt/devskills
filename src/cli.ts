#!/usr/bin/env node

import { Command } from "commander";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { formatSkillList, loadSkills } from "./skills.js";
import { countErrors, formatReport, lintPath } from "./lint.js";
import { formatInstallResult, installSkills } from "./install.js";
import { scaffoldSkill } from "./scaffold.js";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(repoRoot, "skills");

const program = new Command();

program
  .name("devskills")
  .description("A curated collection of Agent Skills for software developers")
  .version("1.0.0");

program
  .command("list")
  .description("List available skills with descriptions")
  .action(async () => {
    console.log(formatSkillList(await loadSkills(skillsDir)));
  });

program
  .command("install")
  .description("Copy skills into .claude/skills (project) or ~/.claude/skills (--global)")
  .argument("[names...]", "Skill names to install")
  .option("--all", "Install every skill")
  .option("--global", "Install into ~/.claude/skills instead of the project")
  .option("--force", "Overwrite skills that are already installed")
  .action(async (names: string[], options: { all?: boolean; global?: boolean; force?: boolean }) => {
    try {
      const result = await installSkills({
        skillsDir,
        names,
        all: options.all ?? false,
        global: options.global ?? false,
        force: options.force ?? false,
      });
      console.log(formatInstallResult(result));
    } catch (error) {
      console.error((error as Error).message);
      process.exitCode = 1;
    }
  });

program
  .command("lint")
  .description("Validate SKILL.md files")
  .argument("[path]", "File or directory to validate", skillsDir)
  .action(async (target: string) => {
    try {
      const reports = await lintPath(resolve(target));
      console.log(formatReport(reports));
      if (countErrors(reports) > 0) process.exitCode = 1;
    } catch (error) {
      console.error((error as Error).message);
      process.exitCode = 1;
    }
  });

program
  .command("new")
  .description("Scaffold a new skill from the template")
  .argument("<name>", "Skill name, lowercase with hyphens")
  .action(async (name: string) => {
    try {
      const created = await scaffoldSkill(name, skillsDir);
      console.log(`created ${created}`);
    } catch (error) {
      console.error((error as Error).message);
      process.exitCode = 1;
    }
  });

program.parseAsync().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
