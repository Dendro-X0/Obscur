import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R10 remaster compact UI apply", () => {
  it("pins design · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r10-remaster-compact-ui-apply-design-2026-11.md");
    expect(design).toContain("verify:r10");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
  });

  it("wires residue helper + shell data-compact without PWA features", () => {
    const residue = readText("apps/desktop-ui/src/settings/vite-settings-residue.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(residue).toContain("VITE_SETTINGS_RESIDUE_CHANGED_EVENT");
    expect(residue).toContain("isViteSettingsCompactUi");
    expect(home).toContain("data-compact");
    expect(home).toContain("pt-shell-compact");
    expect(home).toContain("VITE_SETTINGS_RESIDUE_CHANGED_EVENT");
    expect(home).not.toContain("@/app/features");
    expect(css).toContain(".pt-shell-compact");
  });
});
