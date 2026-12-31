import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak } from "./voice/groups-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5aj Groups conference leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave prove contract", () => {
  it("design locks leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5aj-groups-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5aj-groups-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5aj");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave");
    expect(design).toContain("cycled true");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave");
    expect(recovery).toContain("R5aj");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave.ts");
    expect(helper).toContain("proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(helper).toContain("cycled");
    expect(door).toContain("proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave");
    expect(door).toContain('data-testid="groups-prove-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · cycled", () => {
    const result = runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.cycled).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
