import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R124 remaster outgoing ring timeout default", () => {
  it("pins design · Soft L3 hung-dial invent not claimed", () => {
    const design = readText(
      "specs/backend/r124-remaster-outgoing-ring-timeout-default-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r124-remaster-outgoing-ring-timeout-default.md");
    expect(design).toContain("REMASTER_OUTGOING_RING_TIMEOUT_MS");
    expect(design).toContain("Soft L3 hung-dial invent");
    expect(design).toContain("not claimed");
    expect(spec).toContain("settings-ring-timeout-honesty");
  });

  it("wires default into App and Settings honesty without MainShell", () => {
    const defaults = readText("apps/desktop-ui/src/voice/remaster-voice-defaults.ts");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(defaults).toContain("REMASTER_OUTGOING_RING_TIMEOUT_MS");
    expect(defaults).toContain("45_000");
    expect(app).toContain("REMASTER_OUTGOING_RING_TIMEOUT_MS");
    expect(app).toContain("ringTimeoutMs");
    expect(door).toContain("settings-ring-timeout-honesty");
    expect(door).toContain("remasterRingTimeoutHonesty");
    expect(app).not.toContain("@/app/features");
  });
});
