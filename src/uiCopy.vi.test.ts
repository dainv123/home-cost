import { readdirSync, readFileSync, statSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";

/** Paths that ship user-facing copy (screens, components, HTML shell, buyer-facing data). */
const UI_ROOTS = [
  "src/screens",
  "src/components",
  "src/data/severityGuide.ts",
  "src/data/locations.ts",
  "src/engine/estimate.ts",
  "src/engine/situation.ts",
  "src/engine/quoteCompare.ts",
  "src/engine/formRules.ts",
  "index.html",
];

/**
 * English / analyst fragments that must not appear in product UI string literals.
 * Code identifiers (object keys, event names, file names) are excluded by scanning quotes only.
 */
const FORBIDDEN: { label: string; re: RegExp }[] = [
  { label: "Context (EN screen)", re: /\bContext\b/ },
  { label: "Inspect (EN screen)", re: /\bInspect\b/ },
  { label: "Result (EN screen)", re: /\bResult\b/ },
  { label: "Share (EN)", re: /\bShare\b/ },
  { label: "Estimate (EN)", re: /\bEstimate\b/ },
  { label: "Assumption", re: /\bAssumption\b/ },
  { label: "proxy (UI)", re: /\bproxy\b/i },
  { label: "research (UI)", re: /\bresearch\b/i },
  { label: "Evidence", re: /\bEvidence\b/ },
  { label: "decision id", re: /\bD-\d+\b/ },
  { label: "S4 screen id", re: /\bS4\b/ },
  { label: "far_above enum label", re: /\bfar_above\b/ },
  { label: "giả định (team)", re: /giả định/i },
  { label: "chưa có bằng chứng", re: /chưa có bằng chứng/i },
  { label: "2 tuần validation", re: /2 tuần/i },
];

function collectFiles(path: string): string[] {
  const st = statSync(path);
  if (st.isFile()) return [path];
  const out: string[] = [];
  for (const name of readdirSync(path)) {
    if (name.endsWith(".test.ts") || name.endsWith(".test.tsx")) continue;
    out.push(...collectFiles(join(path, name)));
  }
  return out;
}

/** Extract single/double-quoted and template-literal text (no nested expressions). */
function quotedLiterals(source: string): string[] {
  const withoutBlock = source.replace(/\/\*[\s\S]*?\*\//g, "");
  const withoutLine = withoutBlock.replace(/^\s*\/\/.*$/gm, "");
  const out: string[] = [];
  const re = /(['"`])((?:\\.|(?!\1)[^\\])*?)\1/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(withoutLine))) {
    // Skip import paths
    const before = withoutLine.slice(Math.max(0, m.index - 24), m.index);
    if (/from\s*$/.test(before) || /import\s*$/.test(before)) continue;
    out.push(m[2]);
  }
  // JSX text between tags
  const jsx = withoutLine.matchAll(/>([^<>{]+)</g);
  for (const x of jsx) {
    const t = x[1].trim();
    if (t) out.push(t);
  }
  return out;
}

describe("Vietnamese buyer-facing UI copy", () => {
  it("rejects known English / analyst fragments in UI string literals", () => {
    const files = UI_ROOTS.flatMap((p) => collectFiles(p));
    const hits: string[] = [];

    for (const file of files) {
      const text = readFileSync(file, "utf8");
      for (const lit of quotedLiterals(text)) {
        // Skip code identifiers kept in English (event names, enum keys, css-ish ids).
        if (/^[a-z][a-z0-9_]*$/.test(lit)) continue;
        for (const { label, re } of FORBIDDEN) {
          if (re.test(lit)) {
            hits.push(`${file} [${label}] «${lit.slice(0, 120)}»`);
          }
        }
      }
    }

    expect(hits, hits.join("\n")).toEqual([]);
  });

  it("sets document language to Vietnamese", () => {
    const html = readFileSync("index.html", "utf8");
    expect(html).toMatch(/<html[^>]*\blang=["']vi["']/i);
  });
});
