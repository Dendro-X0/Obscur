import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R25 remaster message search (read-only)", () => {
  it("pins design · Soft L3 Fixed / Continuity not claimed", () => {
    const design = readText(
      "specs/backend/r25-remaster-message-search-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r25-remaster-message-search.md");
    expect(design).toContain("MessageSearchPorts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-message-search");
    expect(spec).toContain("settings-section-search");
  });

  it("wires prefer-native ports without PWA dump or Soft L3 invent", () => {
    const native = readText(
      "apps/desktop-ui/src/search/native-message-search-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const catalog = readText(
      "apps/desktop-ui/src/settings/settings-section-catalog.ts",
    );
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("createNativePersistenceStorePorts");
    expect(native).toContain("searchMessages");
    expect(native).not.toContain("buildPersistenceSearchMessagesRequest");
    expect(door).toContain("messageSearchPorts");
    expect(door).toContain("settings-message-search");
    expect(door).toContain("Soft L3 Fixed not claimed");
    expect(door).not.toContain("@/app/features");
    expect(catalog).toContain('"search"');
    expect(app).toContain("resolveDesktopUiMessageSearchPorts");
    expect(app).toContain("messageSearchPorts={resolvedMessageSearch.ports}");
    expect(home).toContain("messageSearchPorts");
    expect(home).not.toContain("@/app/features");
  });
});
