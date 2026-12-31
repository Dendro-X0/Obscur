import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("TB1 TitleBarProfileChip Copy strip", () => {
  it("design + frontend spec lock already-stripped chip · no MainShell", () => {
    const design = readText(
      "specs/backend/tb1-product-visual-titlebar-profile-chip-copy-strip-design-2026-11.md",
    );
    const spec = readText(
      "docs/frontend-spec-tb1-product-visual-titlebar-profile-chip-copy-strip.md",
    );
    expect(design).toContain("TitleBarProfileChip");
    expect(design).toContain("verify:tb1-visual");
    expect(design).toContain("_cue_retired_v2");
    expect(design).toContain("subtract-already-done");
    expect(spec).toContain("titlebar-lock");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("chip keeps Profiles · Lock · Open · no Copy theater", () => {
    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    expect(chip).toContain('data-obscur-visual="tb1"');
    expect(chip).toContain("titlebar-profiles-menu");
    expect(chip).toContain("titlebar-profiles-open-window");
    expect(chip).toContain("titlebar-profiles-manage");
    expect(chip).toContain('data-testid="titlebar-lock"');
    expect(chip).not.toContain("copyMessagePlaintext");
    expect(chip).not.toContain("Copy-copy");
    expect(chip).not.toContain("titlebar-lock-copy");
    expect(chip).not.toContain("titlebar-profile-name-copy");
    expect(chip).not.toContain("TitleBarProfileSwitcher");
    expect(chip).not.toMatch(/from ["']@\/app\/features/);
  });

  it("V2 retired chip Copy pins remain quarantined", () => {
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/_cue_retired_v2/r1323-remaster-shell-profile-chip-copy.contract.test.ts",
    ))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/_cue_retired_v2/r1010-remaster-titlebar-lock-copy.contract.test.ts",
    ))).toBe(true);
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(vitest).toContain("_cue_retired_v2");
  });
});
