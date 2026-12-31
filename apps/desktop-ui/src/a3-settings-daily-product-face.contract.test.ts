import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("A3 settings daily product face · BATCH A · ≠ Tor invent · Matrix promote tip supersedes Matrix hide", () => {
  it("design + frontend spec", () => {
    const design = "specs/backend/a3-settings-daily-product-face-design-2026-12.md";
    const spec = "docs/frontend-spec-a3-settings-daily-product-face.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toMatch(/BATCH A/);
    expect(readText(design)).toContain("ProfilesHonestyPanel");
    expect(readText(spec)).toContain("settingsSectionsForFace");
    expect(readText(spec)).toContain("profiles-honesty");
  });

  it("marks ProfilesHonesty as lab soak · Manage unmarked", () => {
    expect(readText("apps/desktop-ui/src/profiles/ProfilesHonestyPanel.tsx")).toContain(
      'data-lab-soak-panel="true"',
    );
    expect(readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx")).not.toContain(
      "data-lab-soak-panel",
    );
  });

  it("demo face filter + SettingsDoor · Matrix/Tor visible after promote / Tor tips", () => {
    const filter = readText("apps/desktop-ui/src/settings/filter-settings-sections.ts");
    expect(filter).toContain("settingsSectionsForFace");
    expect(filter).toContain("DEMO_FACE_HIDDEN_SETTINGS_SECTION_IDS");
    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    expect(nav).toContain("settingsSectionsForFace");
    expect(nav).toContain("demoFace");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("demoFace={props.demoFace}");
    /** SPT1 — Matrix/Tor live under Protocols transport tabs (not top-level sections). */
    expect(door).toContain('transportTab === "matrix"');
    expect(door).not.toContain('transportTab === "matrix" && props.demoFace !== true');
    expect(door).toContain('transportTab === "tor"');
    expect(door).not.toContain('transportTab === "tor" && props.demoFace !== true');
    expect(door).toContain('activeSection === "appearance"');
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("verify wired", () => {
    expect(readText("package.json")).toContain("\"verify:a3-settings-daily-product-face\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "a3-settings-daily-product-face.contract.test.ts",
    );
  });
});
