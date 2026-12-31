import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsConferenceRestartSoak } from "./voice/groups-conference-restart";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5s Groups conference restart-after-end prove contract", () => {
  it("design locks restart CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5s-groups-conference-restart-after-end-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5s-groups-conference-restart-after-end.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5s");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("restartGroupsConferenceAfterEnd");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-restart-voice-conference");
    expect(recovery).toContain("R5s");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/voice/groups-conference-restart.ts");
    expect(helper).toContain("restartGroupsConferenceAfterEnd");
    expect(helper).toContain("sfuVideoClaimable: false");
    expect(door).toContain("restartGroupsConferenceAfterEnd");
    expect(door).toContain('data-testid="groups-restart-voice-conference"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags", () => {
    const result = runGroupsConferenceRestartSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
