import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceLeaveMemberSoak } from "./voice/groups-conference-leave-member";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5t Groups conference leave-member prove contract", () => {
  it("design locks leave CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5t-groups-conference-leave-member-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5t-groups-conference-leave-member.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5t");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("leaveGroupsConferenceMember");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-leave-conference-member");
    expect(recovery).toContain("R5t");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-leave-member.ts");
    expect(helper).toContain("leaveGroupsConferenceMember");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(door).toContain("leaveGroupsConferenceMember");
    expect(door).toContain('data-testid="groups-leave-conference-member"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags", () => {
    const result = runGroupsConferenceLeaveMemberSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
