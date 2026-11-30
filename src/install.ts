import { cp, mkdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { homedir } from "node:os";
import pc from "picocolors";
import { loadSkills } from "./skills.js";

export interface InstallRequest {
  skillsDir: string;
  names: string[];
  all: boolean;
  global: boolean;
  force: boolean;
  /** Project install root. Defaults to the current working directory. */
  projectDir?: string;
}

export interface InstallResult {
  installed: string[];
  skipped: string[];
  targetDir: string;
}

export function targetDirFor(global: boolean, projectDir = process.cwd()): string {
  return global
    ? join(homedir(), ".claude", "skills")
    : join(projectDir, ".claude", "skills");
}

/**
 * Copy skill folders into the Claude skills directory.
 * Throws if a requested name does not exist or the destination exists
 * without `force`.
 */
export async function installSkills(request: InstallRequest): Promise<InstallResult> {
  const available = await loadSkills(request.skillsDir);
  const known = new Set(available.map((skill) => skill.name));

  const wanted = request.all ? [...known] : request.names;
  if (wanted.length === 0) {
    throw new Error("No skill names given. Pass names or --all.");
  }
  for (const name of wanted) {
    if (!known.has(name)) throw new Error(`Unknown skill: ${name}`);
  }

  const targetDir = targetDirFor(request.global, request.projectDir);
  await mkdir(targetDir, { recursive: true });

  const installed: string[] = [];
  const skipped: string[] = [];

  for (const name of wanted) {
    const destination = join(targetDir, name);
    try {
      await stat(destination);
      if (!request.force) {
        skipped.push(name);
        continue;
      }
    } catch {
      // destination does not exist yet
    }
    await cp(join(request.skillsDir, name), destination, { recursive: true, force: true });
    installed.push(name);
  }

  return { installed, skipped, targetDir };
}

export function formatInstallResult(result: InstallResult): string {
  const lines: string[] = [];
  for (const name of result.installed) lines.push(pc.green(`installed ${name}`));
  for (const name of result.skipped) {
    lines.push(pc.yellow(`skipped ${name} (already exists, use --force to overwrite)`));
  }
  if (result.installed.length === 0 && result.skipped.length > 0) {
    lines.push(pc.red("Nothing installed."));
  }
  lines.push(`target: ${result.targetDir}`);
  return lines.join("\n");
}
