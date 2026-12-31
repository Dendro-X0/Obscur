import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5i Groups conference start contract", () => {
  it("design locks Groups members → conference · SFU / multiparty sync not claimed", () => {
    const design = readText("specs/backend/r5i-groups-conference-start-design-2026-11.md");
    expect(design).toContain("startConferenceFromGroupMembers");
    expect(design).toContain("GroupsDoor");
    expect(design).toMatch(/SFU/i);
    expect(design).toContain("multiparty sync");
  });

  it("wires GroupsDoor CTA + helper · no MainShell", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/conference-from-group.ts");
    // R5o chains via startConferenceFromGroupWithSfuVideo · R5i helper still owns seat/mesh.
    expect(door).toMatch(/startConferenceFromGroup(Members|WithSfuVideo)/);
    expect(door).toContain("groups-start-voice-conference");
    expect(helper).toContain("startConferenceFromGroupMembers");
    expect(helper).toContain("CONFERENCE_MAX_MEMBERS");
    expect(helper).toContain("SFU video not claimed");
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });
});
