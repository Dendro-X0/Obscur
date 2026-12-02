import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("V5 product visual motion system", () => {
  it("design + frontend spec lock motion tip · no MainShell", () => {
    const design = readText("specs/backend/v5-product-visual-motion-design-2026-11.md");
    const spec = readText("docs/frontend-spec-v5-product-visual-motion.md");
    expect(design).toContain("obscur-page-enter");
    expect(design).toContain("obscur-door-enter");
    expect(design).toContain("ProductDoors");
    expect(design).toContain("prefers-reduced-motion");
    expect(design).toContain("V6");
    expect(spec).toContain("obscur-door-enter");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("CSS exposes page/door enter + reduced-motion kill", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("@keyframes obscur-page-enter");
    expect(css).toContain("@keyframes obscur-door-enter");
    expect(css).toContain(".obscur-page-enter");
    expect(css).toContain(".obscur-door-enter");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain("--motion-base: 0ms");
  });

  it("ProductDoors panel remounts with door enter · no Copy chrome", () => {
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    // V6 may bump the visual marker; motion contract still requires enter remount.
    expect(doors).toMatch(/data-obscur-visual="v[56]"/);
    expect(doors).toContain("obscur-door-enter");
    expect(doors).toContain("key={active}");
    expect(doors).toContain("ProductDoorsRail");
    expect(doors).toContain("product-doors-tablist");
    expect(doors).not.toContain("copyMessagePlaintext");
    expect(doors).not.toContain("product-doors-copy");
    expect(doors).not.toMatch(/from ["']@\/app\/features/);
  });

  it("cue pins quarantined", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_v5/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(readme).toContain("V5");
    expect(vitest).toContain("_cue_retired_v5");
  });
});
