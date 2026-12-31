import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R11 remaster display name + Network toggle", () => {
  it("pins design · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r11-remaster-display-name-network-design-2026-11.md");
    expect(design).toContain("verify:r11");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(design).toContain("≠ live mesh");
  });

  it("wires shell display name + relay toggle without PWA features", () => {
    const residue = readText("apps/desktop-ui/src/settings/vite-settings-residue.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(residue).toContain("viteSettingsDisplayName");
    expect(residue).toContain("setViteSettingsRelayEnabled");
    expect(home).toContain("shell-display-name");
    expect(home).toContain("viteSettingsDisplayName");
    expect(home).not.toContain("@/app/features");
    expect(settings).toContain("settings-relay-toggle-");
    expect(settings).toContain("setViteSettingsRelayEnabled");
    expect(settings).not.toContain("@/app/features");
  });
});
