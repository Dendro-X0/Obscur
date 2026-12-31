import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CSS1 product visual CSS purge", () => {
  it("design + frontend spec lock trivial cue purge · keep product", () => {
    const design = readText("specs/backend/css1-product-visual-css-purge-design-2026-11.md");
    const spec = readText("docs/frontend-spec-css1-product-visual-css-purge.md");
    expect(design).toContain("_cue_retired_css");
    expect(design).toContain("margin");
    expect(design).toContain("verify:css1-visual");
    expect(spec).toContain("product-door");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("styles.css keeps product surfaces · shrinks vs prior mass", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("product-door-surface");
    expect(css).toContain("auth-door-surface");
    expect(css).toContain("obscur-page-enter");
    expect(css).toContain("settings-door-layout");
    expect(css).toContain("data-demo-face");
    expect(css.length).toBeLessThan(120_000);
    // Trivial L-BATCH theater should not dominate
    expect((css.match(/L-BATCH/g) ?? []).length).toBeLessThan(20);
  });

  it("retired cue CSS quarantined · not imported", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_css/README.md");
    const retired = readText(
      "apps/desktop-ui/src/_cue_retired_css/l-batch-trivial-cues.css",
    );
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(readme).toContain("CSS1");
    expect(retired).toContain("cue");
    expect(retired.length).toBeGreaterThan(100_000);
    expect(css).not.toContain("@import \"./_cue_retired_css");
    expect(css).not.toContain("@import '../_cue_retired_css");
  });

  it("evidence artifact records savings", () => {
    const path = "docs/handoffs/css1-styles-purge-baseline-latest.json";
    expect(existsSync(join(REPO_ROOT, path))).toBe(true);
    const evidence = JSON.parse(readText(path)) as {
      savedBytes?: number;
      removedRules?: number;
      after?: { bytes?: number };
    };
    expect(evidence.removedRules ?? 0).toBeGreaterThan(500);
    expect(evidence.savedBytes ?? 0).toBeGreaterThan(500_000);
    expect(evidence.after?.bytes ?? 999_999).toBeLessThan(100_000);
  });
});
