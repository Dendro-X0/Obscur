import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceEndSoak } from "./voice/groups-conference-end";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5r Groups conference end prove contract", () => {
  it("design locks end CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5r-groups-conference-end-prove-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5r-groups-conference-end-prove.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5r");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("endGroupsConference");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-end-voice-conference");
    expect(recovery).toContain("R5r");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-end.ts");
    expect(helper).toContain("endGroupsConference");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(door).toContain("endGroupsConference");
    expect(door).toContain('data-testid="groups-end-voice-conference"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags", () => {
    const result = runGroupsConferenceEndSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
