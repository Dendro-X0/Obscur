import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceSfuAttachSoak } from "./voice/conference-from-group-sfu";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5o Groups→conference→SFU attach contract", () => {
  it("design locks Groups chain · Pass not claimed", () => {
    const design = readText("specs/backend/r5o-groups-conference-sfu-attach-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5o-groups-conference-sfu-attach.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5o");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("startConferenceFromGroupWithSfuVideo");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-start-voice-conference");
    expect(recovery).toContain("R5o");
  });

  it("GroupsDoor CTA + wire without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const wire = readText("apps/desktop-ui/src/voice/conference-from-group-sfu.ts");
    expect(wire).toContain("startConferenceFromGroupWithSfuVideo");
    expect(wire).toContain("sfuVideoClaimable: false");
    expect(wire).toContain("attachConferencePeersToSfuVideo");
    expect(door).toContain("startConferenceFromGroupWithSfuVideo");
    expect(door).toContain('data-testid="groups-start-voice-conference"');
    expect(door).toContain("sfuPorts");
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips sfuVideoClaimable", () => {
    const result = runGroupsConferenceSfuAttachSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.videoSessionReady).toBe(true);
  });
});
