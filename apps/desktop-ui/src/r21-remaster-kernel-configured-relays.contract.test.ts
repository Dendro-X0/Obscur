import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R21 remaster kernel configured relays (read-only)", () => {
  it("pins design · live mesh / Soft L3 Fixed not claimed", () => {
    const design = readText(
      "specs/backend/r21-remaster-kernel-configured-relays-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r21-remaster-kernel-configured-relays.md");
    expect(design).toContain("listConfigured");
    expect(design).toContain("live mesh");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/live mesh\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-kernel-relays");
    expect(spec).toContain("settings-kernel-relay-list");
  });

  it("wires prefer-native ports without PWA dump or live mesh invent", () => {
    const native = readText(
      "apps/desktop-ui/src/settings/native-configured-relay-urls-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("createNativeTransportStorePorts");
    expect(native).toContain("listConfiguredRelayUrls");
    expect(native).not.toContain("buildTransportListConfiguredRelayUrlsRequest");
    expect(door).toContain("configuredRelayUrlsPorts");
    expect(door).toContain("settings-kernel-relays");
    expect(door).toContain("≠ live mesh");
    expect(door).not.toContain("@/app/features");
    expect(app).toContain("resolveDesktopUiConfiguredRelayUrlsPorts");
    expect(app).toContain("configuredRelayUrlsPorts={resolvedConfiguredRelayUrls.ports}");
    expect(home).toContain("configuredRelayUrlsPorts");
    expect(home).not.toContain("@/app/features");
  });
});
