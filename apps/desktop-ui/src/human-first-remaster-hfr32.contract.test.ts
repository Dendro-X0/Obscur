import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR32,
  HUMAN_FIRST_HFR32_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR32_NAMED_ASK,
  HUMAN_FIRST_HFR32_OWNER,
  HUMAN_FIRST_HFR32_PASS_INVENT,
  HUMAN_FIRST_HFR32_PROOF_GATE,
  HUMAN_FIRST_HFR32_STAMP,
  HUMAN_FIRST_HFR32_SURFACES,
} from "./human-first-remaster-hfr32";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR32 · title bar chrome · ≠ MainShell dump", () => {
  it("pins design · frontend · invent false · ladder", () => {
    const design = "specs/backend/human-first-remaster-hfr32-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr32.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("title bar");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr32");
    expect(HUMAN_FIRST_HFR32).toBe(true);
    expect(HUMAN_FIRST_HFR32_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR32_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR32_NAMED_ASK).toBe("human-first-remaster HFR32");
    expect(HUMAN_FIRST_HFR32_PROOF_GATE).toBe("verify:human-first-remaster-hfr32");
    expect(HUMAN_FIRST_HFR32_OWNER).toContain("TitleBar");
    expect(HUMAN_FIRST_HFR32_STAMP).toBe("hfr32");
    expect([...HUMAN_FIRST_HFR32_SURFACES]).toEqual([
      "titlebar-root--hfr32",
      "titlebar-trailing",
      "titlebar-profile-chip--hfr32",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr32");
  });

  it("wires trailing cluster · quiet Lock · sep · no PWA dump", () => {
    const bar = readText("apps/desktop-ui/src/shell/TitleBar.tsx");
    expect(bar).toContain("titlebar-root--");
    expect(bar).toContain("titlebar-trailing");
    expect(bar).toContain("titlebar-trailing-sep");
    expect(bar).toContain("HUMAN_FIRST_HFR32_STAMP");
    expect(bar).toContain("obscur-logo-light.svg");
    expect(bar).toContain("text-zinc-900");
    expect(bar).toContain("dark:text-zinc-100");
    expect(bar).not.toContain("@/app/features");

    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    expect(chip).toContain("titlebar-profile-actions");
    expect(chip).toContain("titlebar-action-lock");
    expect(chip).toContain('variant="ghost"');
    expect(chip).toContain("HUMAN_FIRST_HFR32_STAMP");
    expect(chip).not.toContain("@/app/features");
    expect(chip).not.toContain("TitleBarProfileSwitcher");

    const controls = readText("apps/desktop-ui/src/shell/WindowControls.tsx");
    expect(controls).toContain("titlebar-window-controls");
    expect(controls).toContain("hfr32");
    expect(controls).toContain("text-zinc-600");
    expect(controls).toContain("dark:text-zinc-300");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("titlebar-trailing-sep");
    expect(css).toContain("titlebar-root--hfr32");
    expect(css).toContain("titlebar-profile-actions");
    expect(css).toContain("Light window rules");
    expect(css).toContain("titlebar-action-profiles");
    expect(css).toContain("--border: oklch(0 0 0 / 7%)");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:human-first-remaster-hfr32");
  });
});
