import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceJoinMemberSoak } from "./voice/groups-conference-join-member";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5u Groups conference join-member prove contract", () => {
  it("design locks join CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5u-groups-conference-join-member-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5u-groups-conference-join-member.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5u");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("joinGroupsConferenceMember");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-join-conference-member");
    expect(recovery).toContain("R5u");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-join-member.ts");
    expect(helper).toContain("joinGroupsConferenceMember");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(door).toContain("joinGroupsConferenceMember");
    expect(door).toContain('data-testid="groups-join-conference-member"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags", () => {
    const result = runGroupsConferenceJoinMemberSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
