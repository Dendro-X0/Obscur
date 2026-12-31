import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("NF1 product visual native feel", () => {
  it("design + frontend spec lock native chrome · no MainShell · no 10k invent", () => {
    const design = readText(
      "specs/backend/nf1-product-visual-native-feel-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-nf1-product-visual-native-feel.md");
    expect(design).toContain("WindowControls");
    expect(design).toContain("verify:nf1-visual");
    expect(design).toContain("_cue_retired_nf1");
    expect(design).toContain("≠ invent");
    expect(spec).toContain("window-minimize");
    expect(spec).toContain("overscroll-behavior");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("WindowControls keeps min/max/close · drops Copy theater", () => {
    const controls = readText("apps/desktop-ui/src/shell/WindowControls.tsx");
    expect(controls).toContain('data-obscur-visual="nf1"');
    expect(controls).toContain("window-minimize");
    expect(controls).toContain("window-maximize");
    expect(controls).toContain("window-close");
    expect(controls).not.toContain("copyMessagePlaintext");
    expect(controls).not.toContain("Copy-copy");
    expect(controls).not.toContain("window-minimize-copy");
    expect(controls).not.toMatch(/from ["']@\/app\/features/);
  });

  it("TitleBar double-click maximize · nf1 stamp", () => {
    const title = readText("apps/desktop-ui/src/shell/TitleBar.tsx");
    expect(title).toContain('data-obscur-visual="nf1"');
    expect(title).toContain("onDoubleClick");
    expect(title).toContain("windowMaximize");
    expect(title).toContain("windowUnmaximize");
    expect(title).toContain("titlebar-drag-region");
    expect(title).not.toMatch(/from ["']@\/app\/features/);
  });

  it("styles carry scrollbar · selection · overscroll · titlebar no-select", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("overscroll-behavior: none");
    expect(css).toContain("::selection");
    expect(css).toContain("scrollbar-width: thin");
    expect(css).toContain(".titlebar-root");
    expect(css).toContain("user-select: none");
  });

  it("retired window-control Copy pins quarantined", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_nf1/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(readme).toContain("NF1");
    expect(vitest).toContain("_cue_retired_nf1");
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/_cue_retired_nf1/r1324-remaster-shell-window-controls-copy.contract.test.ts",
    ))).toBe(true);
  });
});
