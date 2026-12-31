import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("discovery exact face · description densify", () => {
  it("locks tip · cues · frontend spec · no PWA dump", () => {
    const tip = "docs/program/discovery-exact-face-description-densify-2026-12.md";
    const spec = "docs/frontend-spec-discovery-exact-face-description-densify.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "docs/assets/ui-cues/discovery-exact-2026-12/old-exact-match-face.png",
    ))).toBe(true);
    expect(readText(tip)).toContain("Description");
    expect(readText(tip)).not.toMatch(/from ["']@\/app\/features/);
    expect(readText(spec)).toContain("Description textarea");
  });

  it("wires Settings description + Discovery local face fields", () => {
    const residue = readText("apps/desktop-ui/src/settings/vite-settings-residue.ts");
    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    const door = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    const resolve = readText("apps/desktop-ui/src/discovery/discovery-people-resolve.ts");
    const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
      translation: Record<string, string>;
    };

    expect(residue).toContain("description: string");
    expect(residue).toContain("VITE_SETTINGS_DESCRIPTION_MAX_CHARS");
    expect(card).toContain("settings-description");
    expect(card).toContain("id: \"description\"");
    expect(resolve).toContain("avatarUrl: string");
    expect(resolve).toContain("description: string");
    expect(door).toContain("discovery-local-friend-code-username");
    expect(door).toContain("discovery-local-friend-code-description");
    expect(door).toContain("AvatarImage");
    expect(door).not.toContain("@/app/features");
    expect(en.translation["settings.identity.description"]).toBe("Description");
  });
});
