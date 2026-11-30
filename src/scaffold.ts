import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SKILL_NAME = /^[a-z][a-z0-9-]*$/;

export function bundledTemplateDir(): string {
  return join(dirname(fileURLToPath(import.meta.url)), "..", "templates", "skill-template");
}

/** Scaffold skills/<name> from the template. Refuses invalid or existing names. */
export async function scaffoldSkill(
  name: string,
  skillsDir: string,
  templateDir: string = bundledTemplateDir(),
): Promise<string> {
  if (!SKILL_NAME.test(name)) {
    throw new Error(
      `Invalid skill name "${name}". Use lowercase letters, digits, and hyphens, starting with a letter.`,
    );
  }

  const destination = join(skillsDir, name);
  try {
    await mkdir(destination);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      throw new Error(`Skill already exists: ${destination}`);
    }
    throw error;
  }

  await cp(templateDir, destination, { recursive: true });

  const skillFile = join(destination, "SKILL.md");
  const content = await readFile(skillFile, "utf-8");
  await writeFile(
    skillFile,
    content.replaceAll("skill-name", name).replaceAll("Skill Title", titleFrom(name)),
  );
  return destination;
}

function titleFrom(name: string): string {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export { titleFrom };
