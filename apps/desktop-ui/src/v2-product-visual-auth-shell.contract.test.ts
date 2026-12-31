import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("V2 product visual auth + shell chrome", () => {
  it("design + frontend spec lock AuthDoor/TitleBar only · no MainShell", () => {
    const design = readText("specs/backend/v2-product-visual-auth-shell-design-2026-11.md");
    const spec = readText("docs/frontend-spec-v2-product-visual-auth-shell.md");
    expect(design).toContain("AuthDoor");
    expect(design).toContain("TitleBar");
    expect(design).toContain("data-obscur-visual");
    expect(design).toContain("_cue_retired_v2");
    expect(design).toContain("messenger visual depth (V3)");
    expect(spec).toContain("auth-door-surface");
    expect(spec).toContain("prefers-reduced-motion");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
    expect(design).not.toMatch(/from ["']@\/app\/features/);
  });

  it("AuthDoor product face has no Copy cue clusters · keeps functional testids", () => {
    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    // HFR7 unlock/create · HFR2 shell-ready/bind · TitleBar stamps unchanged below.
    expect(auth).toContain('data-obscur-visual="hfr7"');
    expect(auth).toContain('data-obscur-visual="hfr2"');
    expect(auth).toContain("auth-door-surface");
    expect(auth).toContain("auth-actions--primary");
    expect(auth).toContain('data-testid="auth-door-locked"');
    expect(auth).toContain('data-testid="auth-door-create"');
    expect(auth).toContain('data-testid="auth-unlock-submit"');
    expect(auth).toContain('data-testid="auth-create-submit"');
    expect(auth).toContain('data-testid="auth-bind-complete"');
    expect(auth).toContain('data-testid="auth-lock"');
    expect(auth).not.toContain("copyMessagePlaintext");
    expect(auth).not.toContain("Copy brand");
    expect(auth).not.toContain("auth-unlock-brand-copy");
    expect(auth).not.toContain("auth-unlock-brand-copy-copy");
    expect(auth).not.toMatch(/from ["']@\/app\/features/);
  });

  it("TitleBar + ProfileChip product face has no Copy cue clusters", () => {
    const bar = readText("apps/desktop-ui/src/shell/TitleBar.tsx");
    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    // NF1 owns TitleBar stamp (double-click maximize · controls strip); chip remains V2.
    expect(bar).toContain('data-obscur-visual="nf1"');
    expect(bar).toContain('data-testid="desktop-ui-title-bar"');
    expect(bar).not.toContain("copyMessagePlaintext");
    expect(bar).not.toContain("desktop-ui-title-bar-copy");
    // TB1 owns chip stamp (Copy strip lock); product controls unchanged from V2.
    expect(chip).toContain('data-obscur-visual="tb1"');
    expect(chip).toContain("titlebar-profiles-menu");
    expect(chip).toContain('data-testid="titlebar-lock"');
    expect(chip).not.toContain("copyMessagePlaintext");
    expect(chip).not.toContain("titlebar-lock-copy");
    expect(chip).not.toMatch(/from ["']@\/app\/features/);
  });

  it("styles carry auth-door-surface + reduced-motion enter", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".auth-door-surface");
    expect(css).toContain("obscur-auth-enter");
    expect(css).toContain("prefers-reduced-motion");
    expect(css).toContain("--motion-base");
  });

  it("cue presence pins quarantined · MASTER still forbids cue-mine face", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_v2/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    const master = readText("design-system/MASTER.md");
    expect(readme).toContain("V2");
    expect(vitest).toContain("_cue_retired_v2");
    expect(master).toContain("Copy / Copy-copy");
  });
});
