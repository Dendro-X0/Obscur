/**
 * K31 / #2094 — remaster must not re-import PWA dual owners (L-NO-FEATURES).
 * Soft L3 invent not claimed · Tor Verified not claimed.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC_ROOT = HERE;
const REPO_ROOT = join(HERE, "../../..");

/** Import / require shapes only — honesty comments that say "no @/app/features" are allowed. */
const FORBIDDEN_IMPORT_RES: ReadonlyArray<{ label: string; re: RegExp }> = [
  { label: "@/app/features", re: /from\s+["']@\/app\/features/ },
  { label: "apps/pwa/app/features", re: /from\s+["'][^"']*apps\/pwa\/app\/features/ },
  { label: "MessagingProvider", re: /from\s+["'][^"']*MessagingProvider["']|import\s*\{[^}]*MessagingProvider/ },
  { label: "dm-kernel", re: /from\s+["'][^"']*dm-kernel/ },
  { label: "auth-kernel", re: /from\s+["'][^"']*auth-kernel/ },
  { label: "MainShell", re: /from\s+["'][^"']*MainShell["']|import\s*\{[^}]*MainShell/ },
];

const collectTsFiles = (dir: string, out: string[] = []): string[] => {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.endsWith(".contract.test.ts")) {
      continue;
    }
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      collectTsFiles(full, out);
      continue;
    }
    if (/\.(ts|tsx)$/.test(name) && !name.endsWith(".test.ts") && !name.endsWith(".test.tsx")) {
      out.push(full);
    }
  }
  return out;
};

describe("K31 remaster dual-owner fence", () => {
  it("pins design · Tor Verified / Soft L3 invent not claimed", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k31-remaster-dual-owner-fence-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K31");
    expect(design).toContain("L-NO-FEATURES");
    expect(design).toContain("Tor Verified false");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
  });

  it("scans remaster src for forbidden PWA dual-owner imports", () => {
    const files = collectTsFiles(SRC_ROOT);
    expect(files.length).toBeGreaterThan(50);
    const hits: string[] = [];
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      for (const rule of FORBIDDEN_IMPORT_RES) {
        if (rule.re.test(text)) {
          hits.push(`${relative(REPO_ROOT, file)} :: ${rule.label}`);
        }
      }
    }
    expect(hits, hits.join("\n")).toEqual([]);
  });
});
