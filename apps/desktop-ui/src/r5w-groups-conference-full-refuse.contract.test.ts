import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceFullRefuseSoak } from "./voice/groups-conference-full-refuse";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5w Groups conference full-room refuse prove contract", () => {
  it("design locks full refuse CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5w-groups-conference-full-refuse-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5w-groups-conference-full-refuse.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5w");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("proveGroupsConferenceFullRefuse");
    expect(design).toContain("refused true");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-full-refuse");
    expect(recovery).toContain("R5w");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-full-refuse.ts");
    expect(helper).toContain("proveGroupsConferenceFullRefuse");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(helper).toContain("refused");
    expect(door).toContain("proveGroupsConferenceFullRefuse");
    expect(door).toContain('data-testid="groups-prove-conference-full-refuse"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · refused", () => {
    const result = runGroupsConferenceFullRefuseSoak();
    expect(result.ok).toBe(true);
    expect(result.refused).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
