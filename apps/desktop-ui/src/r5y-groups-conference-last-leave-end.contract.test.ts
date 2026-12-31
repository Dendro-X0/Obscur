import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceLastLeaveEndSoak } from "./voice/groups-conference-last-leave-end";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5y Groups conference last-member leave ends prove contract", () => {
  it("design locks last-leave-end CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5y-groups-conference-last-leave-end-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5y-groups-conference-last-leave-end.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5y");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("proveGroupsConferenceLastLeaveEnd");
    expect(design).toContain("ended true");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-last-leave-end");
    expect(recovery).toContain("R5y");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-last-leave-end.ts");
    expect(helper).toContain("proveGroupsConferenceLastLeaveEnd");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(helper).toContain("ended");
    expect(door).toContain("proveGroupsConferenceLastLeaveEnd");
    expect(door).toContain('data-testid="groups-prove-conference-last-leave-end"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · ended", () => {
    const result = runGroupsConferenceLastLeaveEndSoak();
    expect(result.ok).toBe(true);
    expect(result.ended).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
