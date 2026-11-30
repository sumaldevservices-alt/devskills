import { readFile } from "node:fs/promises";

export interface Frontmatter {
  name?: string;
  description?: string;
}

export interface SkillDoc {
  frontmatter: Frontmatter;
  body: string;
  lines: string[];
}

/** Parse the leading `---` block. Throws if it is missing or unclosed. */
export function parseFrontmatter(content: string): SkillDoc {
  const lines = content.split("\n");
  if (lines[0] !== "---") {
    throw new Error("No YAML frontmatter found");
  }

  const frontmatter: Frontmatter = {};
  let end = -1;

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (line === "---") {
      end = i;
      break;
    }
    const colonIdx = line.indexOf(": ");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx);
    const value = line.slice(colonIdx + 2).trim().replace(/^"(.*)"$/, "$1");
    if (key === "name") frontmatter.name = value;
    if (key === "description") frontmatter.description = value;
  }

  if (end === -1) {
    throw new Error("Missing closing --- for YAML frontmatter");
  }

  return { frontmatter, body: lines.slice(end + 1).join("\n"), lines };
}

export async function readSkillDoc(path: string): Promise<SkillDoc> {
  return parseFrontmatter(await readFile(path, "utf-8"));
}
