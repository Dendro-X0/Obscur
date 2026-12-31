import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("A1 remaster quarantine product face · BATCH A · ≠ AV invent", () => {
  it("design + frontend spec · lab chrome gate", () => {
    const design = "specs/backend/a1-remaster-quarantine-product-face-design-2026-12.md";
    const spec = "docs/frontend-spec-a1-remaster-quarantine-product-face.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toMatch(/BATCH A/);
    expect(readText(design)).toContain("OBSCUR_QUARANTINE_LAB_CHROME");
    expect(readText(spec)).toContain("data-lab-chrome");
    expect(readText(spec)).toContain("demoFace");
  });

  it("QuarantinePanel gates prove stack · retains prove testids in source", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("readQuarantineLabChromeEnabled");
    expect(panel).toContain("data-lab-chrome");
    expect(panel).toContain("showLabChrome");
    expect(panel).toContain("quarantine-lab-prove-stack");
    expect(panel).toContain("quarantine-prove-receive-pointer");
    expect(panel).toContain("quarantine-prove-export-consent");
    expect(panel).toMatch(/demoFace\?/);
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("CSS hides cue-copy on product face · callers wire demoFace", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain('data-lab-chrome="off"');
    expect(css).toContain('data-testid$="-copy"');

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const storage = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(home).toContain("demoFace={props.demoFace}");
    expect(storage).toContain("demoFace={props.demoFace}");
  });

  it("verify wired · helper unit present", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/quarantine/quarantine-lab-chrome.ts"))).toBe(true);
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:a1-quarantine-product-face\"");
    expect(uiPkg).toContain("a1-quarantine-product-face.contract.test.ts");
  });
});
