import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceEndedRefuseSoak } from "./voice/groups-conference-ended-refuse";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5x Groups conference ended-room refuse prove contract", () => {
  it("design locks ended refuse CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5x-groups-conference-ended-refuse-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5x-groups-conference-ended-refuse.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5x");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("proveGroupsConferenceEndedRefuse");
    expect(design).toContain("refused true");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-ended-refuse");
    expect(recovery).toContain("R5x");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-ended-refuse.ts");
    expect(helper).toContain("proveGroupsConferenceEndedRefuse");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(helper).toContain("refused");
    expect(door).toContain("proveGroupsConferenceEndedRefuse");
    expect(door).toContain('data-testid="groups-prove-conference-ended-refuse"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · refused", () => {
    const result = runGroupsConferenceEndedRefuseSoak();
    expect(result.ok).toBe(true);
    expect(result.refused).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
