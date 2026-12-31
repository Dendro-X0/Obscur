import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R31 remaster Network kernel refresh", () => {
  it("pins design · Soft L3 Fixed / live mesh not claimed", () => {
    const design = readText(
      "specs/backend/r31-remaster-network-kernel-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r31-remaster-network-kernel-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("live mesh");
    expect(design).not.toMatch(/live mesh\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-kernel-relay-refresh");
    expect(spec).toContain("settings-kernel-checkpoint-refresh");
  });

  it("wires refresh without PWA dump or live mesh invent", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const engine = readText("apps/desktop/src-tauri/src/commands/engine.rs");
    expect(door).toContain("settings-kernel-relay-refresh");
    expect(door).toContain("settings-kernel-checkpoint-refresh");
    expect(door).toContain("≠ live mesh");
    expect(door).not.toContain("@/app/features");
    expect(engine).toContain("listConfiguredRelayUrls");
    expect(engine).toContain("listRelayCheckpoints");
    expect(engine).toContain("\"transport\"");
  });
});
