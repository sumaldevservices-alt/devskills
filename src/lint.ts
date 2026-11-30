import { readdir, readFile, stat } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import pc from "picocolors";
import { parseFrontmatter } from "./frontmatter.js";

export interface Finding {
  level: "error" | "warning";
  message: string;
}

export interface FileReport {
  file: string;
  findings: Finding[];
}

const MAX_DESCRIPTION = 500;
const MIN_DESCRIPTION = 20;
const MAX_LINES = 200;

function hasTrigger(description: string): boolean {
  const text = description.toLowerCase();
  return (
    text.includes("use when") ||
    text.includes("when to use") ||
    text.includes("trigger")
  );
}

/** Validate one SKILL.md. `file` is stored as given so reports stay readable. */
export async function lintFile(file: string): Promise<FileReport> {
  const findings: Finding[] = [];
  let content: string;
  try {
    content = await readFile(file, "utf-8");
  } catch (error) {
    return {
      file,
      findings: [{ level: "error", message: `Cannot read file: ${String(error)}` }],
    };
  }

  let doc;
  try {
    doc = parseFrontmatter(content);
  } catch (error) {
    return { file, findings: [{ level: "error", message: (error as Error).message }] };
  }

  const folder = dirname(file).split("/").pop() ?? "";
  const { name, description } = doc.frontmatter;

  if (!name) {
    findings.push({ level: "error", message: "Missing 'name' in frontmatter" });
  } else if (name !== folder) {
    findings.push({
      level: "error",
      message: `Name "${name}" does not match folder name "${folder}"`,
    });
  }

  if (!description) {
    findings.push({ level: "error", message: "Missing 'description' in frontmatter" });
  } else {
    if (description.length < MIN_DESCRIPTION) {
      findings.push({
        level: "error",
        message: `Description too short (${description.length} chars, minimum ${MIN_DESCRIPTION})`,
      });
    }
    if (description.length > MAX_DESCRIPTION) {
      findings.push({
        level: "error",
        message: `Description too long (${description.length} chars, maximum ${MAX_DESCRIPTION})`,
      });
    }
    if (!hasTrigger(description)) {
      findings.push({
        level: "error",
        message: 'Description must include a trigger such as "Use when"',
      });
    }
  }

  if (doc.lines.length > MAX_LINES) {
    findings.push({
      level: "error",
      message: `SKILL.md is too long (${doc.lines.length} lines, maximum ${MAX_LINES})`,
    });
  }

  const linkPattern = /\[[^\]]*\]\(([^)]+)\)/g;
  for (const match of doc.body.matchAll(linkPattern)) {
    const target = match[1] ?? "";
    if (target.startsWith("http://") || target.startsWith("https://") || target.startsWith("#")) {
      continue;
    }
    const [pathPart, anchor] = target.split("#");
    if (!pathPart) continue;
    const absolute = resolve(dirname(file), pathPart);
    try {
      await stat(absolute);
    } catch {
      findings.push({ level: "error", message: `Broken relative link: ${target}` });
      continue;
    }
    if (anchor && pathPart.endsWith(".md")) {
      const linked = await readFile(absolute, "utf-8");
      const heading = anchor.toLowerCase().replace(/-/g, " ");
      const headings = linked
        .split("\n")
        .filter((line) => line.startsWith("#"))
        .map((line) => line.replace(/^#+\s*/, "").trim().toLowerCase());
      if (!headings.includes(heading)) {
        findings.push({ level: "error", message: `Broken anchor in link: ${target}` });
      }
    }
  }

  return { file, findings };
}

async function skillFiles(dir: string): Promise<string[]> {
  const found: string[] = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    throw new Error(`Cannot read directory ${dir}: ${(error as Error).message}`);
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      const candidate = join(full, "SKILL.md");
      try {
        await stat(candidate);
        found.push(candidate);
      } catch {
        // No SKILL.md in this folder, skip
      }
    } else if (entry.isFile() && entry.name === "SKILL.md") {
      found.push(full);
    }
  }
  return found.sort();
}

/** Lint a SKILL.md file or every skill folder inside a directory. */
export async function lintPath(target: string): Promise<FileReport[]> {
  const info = await stat(target);
  if (info.isFile()) return [await lintFile(target)];
  const files = await skillFiles(target);
  const reports: FileReport[] = [];
  for (const file of files) reports.push(await lintFile(file));
  return reports;
}

export function countErrors(reports: FileReport[]): number {
  return reports.reduce(
    (total, report) => total + report.findings.filter((f) => f.level === "error").length,
    0,
  );
}

export function formatReport(reports: FileReport[]): string {
  if (reports.length === 0) return pc.yellow("No SKILL.md files found.");
  const lines: string[] = [];
  for (const report of reports) {
    const label = relative(process.cwd(), report.file) || report.file;
    const errors = report.findings.filter((f) => f.level === "error");
    if (errors.length === 0) {
      lines.push(pc.green(`  ${label}: OK`));
      continue;
    }
    lines.push(pc.red(`  ${label}:`));
    for (const finding of errors) lines.push(pc.red(`    error: ${finding.message}`));
  }
  const errors = countErrors(reports);
  lines.push("");
  lines.push(errors === 0 ? pc.green(`${reports.length} file(s) valid`) : pc.red(`${errors} error(s)`));
  return lines.join("\n");
}
