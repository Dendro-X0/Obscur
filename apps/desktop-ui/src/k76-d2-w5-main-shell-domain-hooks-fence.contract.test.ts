/**
 * K76 / #2152 — D2 W5 fence: main-shell visual donor / lab residual only (L-NO-MAINSHELL).
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · MainShell dump not claimed.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K71_D2_NEXT_SUBTRACT_CLASS_ID,
  K71_D2_W5_FENCE_STATUS,
} from "./k71-d2-kill-classes";
import {
  K76_D2_NEXT_SUBTRACT_CLASS_ID,
  K76_REMASTER_STRANGER_FACE_OWNER_PATHS,
  K76_W5_MAIN_SHELL_RESIDUAL_PATHS,
} from "./k76-d2-w5-fence";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const SRC_ROOT = HERE;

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

describe("K76 D2 W5 main-shell domain hooks fence", () => {
  it("pins design · remaster face · W5 residual · next U-BAND", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k76-d2-w5-main-shell-domain-hooks-fence-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K76");
    expect(design).toContain("L-NO-MAINSHELL");
    expect(design).toContain("main-shell");
    expect(design).toContain("#2153");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live home Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    expect(K76_D2_NEXT_SUBTRACT_CLASS_ID).toBe("B2-CLOSE");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K71_D2_W5_FENCE_STATUS).toBe("k76-fenced-visual-donor-lab-residual");
  });

  it("pins remaster face owner and W5 residual markers on disk", () => {
    for (const rel of K76_REMASTER_STRANGER_FACE_OWNER_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
    for (const rel of K76_W5_MAIN_SHELL_RESIDUAL_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
      const text = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(text).toContain("REMASTER_STRANGER_OWNER");
      expect(text).toContain("LAB_RESIDUAL");
      expect(text).toContain("K76");
    }
  });

  it("remaster product src does not import main-shell modules", () => {
    const files = collectTsFiles(SRC_ROOT);
    const hits: string[] = [];
    const forbidden = [
      /from\s+["'][^"']*main-shell["']/,
      /from\s+["'][^"']*main-shell\//,
      /import\s*\{[^}]*useChatActions[^}]*\}/,
      /import\s*\{[^}]*useDmSync[^}]*\}/,
      /import\s*\{[^}]*useChatViewProps[^}]*\}/,
    ];
    const allowHonesty = new Set([
      "k71-d2-kill-classes.ts",
      "k76-d2-w5-fence.ts",
    ]);
    for (const file of files) {
      const rel = relative(SRC_ROOT, file).replace(/\\/g, "/");
      if (allowHonesty.has(rel.split("/").pop() ?? "")) {
        continue;
      }
      const text = readFileSync(file, "utf8");
      for (const re of forbidden) {
        if (re.test(text)) {
          hits.push(rel);
          break;
        }
      }
    }
    expect(hits).toEqual([]);
  });
});
