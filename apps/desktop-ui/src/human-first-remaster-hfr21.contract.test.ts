import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR21,
  HUMAN_FIRST_HFR21_ATMOSPHERE_TOKENS,
  HUMAN_FIRST_HFR21_CONTINUITY_PASS_INVENT,
  HUMAN_FIRST_HFR21_DARK_THEME_COLOR,
  HUMAN_FIRST_HFR21_LIGHT_THEME_COLOR,
  HUMAN_FIRST_HFR21_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR21_NAMED_ASK,
  HUMAN_FIRST_HFR21_OWNER,
  HUMAN_FIRST_HFR21_PASS_INVENT,
  HUMAN_FIRST_HFR21_PROOF_GATE,
  HUMAN_FIRST_HFR21_STAMP,
} from "./human-first-remaster-hfr21";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR21 · atmosphere tokens · ≠ Continuity Pass invent", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr21-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr21.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("atmosphere");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr21");
    expect(readText(spec)).toContain("--atmosphere-shell");
    expect(HUMAN_FIRST_HFR21).toBe(true);
    expect(HUMAN_FIRST_HFR21_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR21_CONTINUITY_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR21_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR21_NAMED_ASK).toBe("human-first-remaster HFR21");
    expect(HUMAN_FIRST_HFR21_PROOF_GATE).toBe("verify:human-first-remaster-hfr21");
    expect(HUMAN_FIRST_HFR21_OWNER).toContain("styles.css");
    expect(HUMAN_FIRST_HFR21_STAMP).toBe("hfr21");
    expect(HUMAN_FIRST_HFR21_LIGHT_THEME_COLOR).toBe("#eef1f8");
    expect(HUMAN_FIRST_HFR21_DARK_THEME_COLOR).toBe("#0c1016");
    expect([...HUMAN_FIRST_HFR21_ATMOSPHERE_TOKENS]).toEqual([
      "--atmosphere-spot",
      "--atmosphere-veil",
      "--atmosphere-wash",
      "--atmosphere-shell",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr21");
  });

  it("wires dual atmosphere tokens · shell surfaces · theme meta · no PWA dump", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR21");
    for (const token of HUMAN_FIRST_HFR21_ATMOSPHERE_TOKENS) {
      expect(css).toContain(token);
    }
    expect(css).toContain("--gradient-main: var(--atmosphere-shell)");
    expect(css).toContain(".pt-shell");
    expect(css).toContain("var(--atmosphere-shell");
    expect(css).toContain(".auth-door-surface");
    expect(css).toContain(".product-door-surface");
    expect(css).not.toContain("@/app/features");

    const theme = readText("apps/desktop-ui/src/shell/remaster-theme.ts");
    expect(theme).toContain("HUMAN_FIRST_HFR21_LIGHT_THEME_COLOR");
    expect(theme).toContain("HUMAN_FIRST_HFR21_DARK_THEME_COLOR");
    expect(theme).toContain("HUMAN_FIRST_HFR24_STAMP");
    expect(theme).not.toMatch(/\bMainShell\b/);

    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("HUMAN_FIRST_HFR24_STAMP");
    expect(app).toContain("data-obscur-visual={HUMAN_FIRST_HFR24_STAMP}");
    expect(app).not.toContain("@/app/features");

    const master = readText("design-system/MASTER.md");
    expect(master).toContain("HFR21");
    expect(master).toContain("--atmosphere-shell");
  });
});
