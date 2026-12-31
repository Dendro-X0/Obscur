import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R22 remaster kernel relay checkpoints (read-only)", () => {
  it("pins design · live mesh / Soft L3 Fixed not claimed", () => {
    const design = readText(
      "specs/backend/r22-remaster-kernel-relay-checkpoints-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r22-remaster-kernel-relay-checkpoints.md");
    expect(design).toContain("listCheckpoints");
    expect(design).toContain("live mesh");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/live mesh\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-kernel-checkpoints");
    expect(spec).toContain("settings-kernel-checkpoint-list");
  });

  it("wires prefer-native ports without PWA dump or live mesh invent", () => {
    const native = readText(
      "apps/desktop-ui/src/settings/native-relay-checkpoints-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("createNativeTransportStorePorts");
    expect(native).toContain("listRelayCheckpoints");
    expect(native).not.toContain("buildTransportListRelayCheckpointsRequest");
    expect(door).toContain("relayCheckpointsPorts");
    expect(door).toContain("settings-kernel-checkpoints");
    expect(door).toContain("≠ live mesh");
    expect(door).not.toContain("@/app/features");
    expect(app).toContain("resolveDesktopUiRelayCheckpointsPorts");
    expect(app).toContain("relayCheckpointsPorts={resolvedRelayCheckpoints.ports}");
    expect(home).toContain("relayCheckpointsPorts");
    expect(home).not.toContain("@/app/features");
  });
});
