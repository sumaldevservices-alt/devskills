import { readdir } from "node:fs/promises";
import { join } from "node:path";
import pc from "picocolors";
import { readSkillDoc } from "./frontmatter.js";

export interface SkillInfo {
  name: string;
  description: string;
}

/** Skills that have a SKILL.md with both name and description. */
export async function loadSkills(skillsDir: string): Promise<SkillInfo[]> {
  let entries;
  try {
    entries = await readdir(skillsDir, { withFileTypes: true });
  } catch {
    return [];
  }

  const skills: SkillInfo[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    try {
      const doc = await readSkillDoc(join(skillsDir, entry.name, "SKILL.md"));
      if (doc.frontmatter.name && doc.frontmatter.description) {
        skills.push({
          name: doc.frontmatter.name,
          description: doc.frontmatter.description,
        });
      }
    } catch {
      continue;
    }
  }
  skills.sort((a, b) => a.name.localeCompare(b.name));
  return skills;
}

export function formatSkillList(skills: SkillInfo[]): string {
  if (skills.length === 0) return pc.yellow("No skills found.");
  const lines = [pc.green(`Available Skills (${skills.length})`), ""];
  for (const skill of skills) {
    lines.push(pc.cyan(skill.name));
    lines.push(`  ${skill.description}`);
    lines.push("");
  }
  return lines.join("\n");
}
