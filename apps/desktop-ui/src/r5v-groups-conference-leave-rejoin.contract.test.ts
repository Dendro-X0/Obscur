import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceLeaveRejoinSoak } from "./voice/groups-conference-leave-rejoin";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5v Groups conference leave→rejoin prove contract", () => {
  it("design locks leave→rejoin CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5v-groups-conference-leave-rejoin-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5v-groups-conference-leave-rejoin.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5v");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("leaveRejoinGroupsConferenceMember");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-leave-rejoin-conference-member");
    expect(recovery).toContain("R5v");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-leave-rejoin.ts");
    expect(helper).toContain("leaveRejoinGroupsConferenceMember");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(door).toContain("leaveRejoinGroupsConferenceMember");
    expect(door).toContain('data-testid="groups-leave-rejoin-conference-member"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags", () => {
    const result = runGroupsConferenceLeaveRejoinSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
