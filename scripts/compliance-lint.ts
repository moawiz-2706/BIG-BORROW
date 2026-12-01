/**
 * compliance-lint — fails the build if banned claims appear in site content.
 * Runs in `prebuild`. Usage: pnpm compliance-lint
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { checkLine } from "./compliance-rules.ts";

const ROOT = process.cwd();
const SCAN_DIRS = ["app", "components", "content", "emails", "lib", "config"];
const EXTS = new Set([".ts", ".tsx", ".mdx", ".md", ".json"]);

function walk(dir: string): string[] {
  let out: string[] = [];
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of entries) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) out = out.concat(walk(p));
    else if (EXTS.has(extname(name))) out.push(p);
  }
  return out;
}

const files = SCAN_DIRS.flatMap((d) => walk(join(ROOT, d)));
const problems: string[] = [];

for (const file of files) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const rule of checkLine(line)) {
      problems.push(`${relative(ROOT, file)}:${i + 1}  [${rule.id}] ${rule.why}\n    ${line.trim().slice(0, 160)}`);
    }
  });
}

if (problems.length) {
  console.error(`\n✖ compliance-lint: ${problems.length} problem(s)\n`);
  console.error(problems.join("\n\n"));
  console.error("\nSee Brand Book 2026 · Guardrails. Rewrite the copy; do not suppress unless the client has approved it in writing.\n");
  process.exit(1);
}
console.log(`✔ compliance-lint: ${files.length} files clean`);
