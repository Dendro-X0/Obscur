import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceRosterSoak } from "./voice/groups-conference-roster";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5q Groups conference roster prove contract", () => {
  it("design locks roster CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5q-groups-conference-roster-prove-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5q-groups-conference-roster-prove.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5q");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("proveGroupsConferenceRoster");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-roster");
    expect(recovery).toContain("R5q");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-roster.ts");
    expect(helper).toContain("proveGroupsConferenceRoster");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(door).toContain("proveGroupsConferenceRoster");
    expect(door).toContain('data-testid="groups-prove-conference-roster"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags", () => {
    const result = runGroupsConferenceRosterSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
