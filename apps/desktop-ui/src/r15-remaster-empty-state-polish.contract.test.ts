import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R15 remaster empty-state polish", () => {
  it("pins design + frontend spec · Continuity Pass not claimed", () => {
    const design = readText("specs/backend/r15-remaster-empty-state-polish-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r15-remaster-empty-state-polish.md");
    expect(design).toContain("verify:r15");
    expect(design).toContain("≠ Continuity Pass");
    expect(design).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("empty-open-continuity");
    expect(spec).toContain("empty-select-first");
  });

  it("wires Continuity + select-first CTAs + compact density without PWA dump", () => {
    const empty = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(empty).toContain("empty-open-continuity");
    expect(empty).toContain("empty-select-first");
    expect(empty).toContain("data-density");
    expect(empty).toContain("Continuity methods");
    expect(home).toContain("onOpenContinuity");
    expect(home).toContain("onSelectFirst");
    expect(home).toContain("emptyDensity");
    expect(home).not.toContain("@/app/features");
    expect(css).toContain(".pt-empty-compact");
  });
});
