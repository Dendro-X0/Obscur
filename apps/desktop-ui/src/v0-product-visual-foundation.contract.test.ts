import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("V0 product visual foundation", () => {
  it("charter + MASTER + frontend spec lock Obscur north star", () => {
    const charter = readText("specs/backend/phase-product-visual-charter-2026-11.md");
    const design = readText("specs/backend/v0-product-visual-foundation-design-2026-11.md");
    const master = readText("design-system/MASTER.md");
    const spec = readText("docs/frontend-spec-v0-product-visual.md");
    expect(charter).toContain("PHASE-PRODUCT-VISUAL");
    expect(charter).toContain("L-NO-MAINSHELL");
    expect(charter).toContain("L-RESPONSIVE");
    expect(charter).toContain("V0");
    expect(design).toContain("verify:v0-visual");
    expect(master).toContain("Obscur");
    expect(master).toContain("--bp-narrow");
    expect(master).toContain("Copy / Copy-copy");
    expect(spec).toContain("--motion-base");
  });

  it("desktop-ui styles expose breakpoint + motion tokens + reduced-motion", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("--bp-narrow: 768px");
    expect(css).toContain("--bp-tablet: 1024px");
    expect(css).toContain("--bp-desktop: 1280px");
    expect(css).toContain("--bp-wide: 1536px");
    expect(css).toContain("--motion-fast: 120ms");
    expect(css).toContain("--motion-base: 200ms");
    expect(css).toContain("--motion-slow: 320ms");
    expect(css).toContain("--ease-out:");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain(".obscur-motion-base");
  });

  it("does not invent MainShell / PWA feature dump this tip", () => {
    const design = readText("specs/backend/v0-product-visual-foundation-design-2026-11.md");
    expect(design).toContain("MainShell");
    expect(design).toMatch(/PAUSED|CANCELLED/);
    expect(design).not.toMatch(/from ["']@\/app\/features/);
  });
});
