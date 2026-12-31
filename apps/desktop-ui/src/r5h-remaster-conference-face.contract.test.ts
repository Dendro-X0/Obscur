import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5h remaster conference face contract", () => {
  it("design locks Settings Calls face · SFU video not claimed", () => {
    const design = readText("specs/backend/r5h-remaster-conference-face-design-2026-11.md");
    expect(design).toContain("ConferenceRoomPanel");
    expect(design).toContain("Settings");
    expect(design).toMatch(/SFU/i);
  });

  it("wires ConferenceRoomPanel into SettingsDoor Calls · no MainShell", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const panel = readText("apps/desktop-ui/src/voice/ConferenceRoomPanel.tsx");
    expect(settings).toContain("ConferenceRoomPanel");
    expect(settings).toContain("MediaPartialHonestyPanel");
    expect(panel).toContain("data-testid=\"conference-room-panel\"");
    expect(panel).toContain("data-testid=\"conference-create\"");
    expect(panel).toContain("data-testid=\"conference-join\"");
    expect(panel).toContain("data-testid=\"conference-mark-mesh\"");
    expect(panel).toContain("SFU video not claimed");
    expect(panel).toContain("createLabConferenceRoomPorts");
    expect(settings).not.toMatch(/MainShell|@\/app\/features/);
  });
});
