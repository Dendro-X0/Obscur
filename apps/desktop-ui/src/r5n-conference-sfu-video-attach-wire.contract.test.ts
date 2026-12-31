import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runConferenceSfuVideoWireSoak } from "./voice/conference-sfu-video-wire";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5n conference↔SFU video attach wire contract", () => {
  it("design locks wire · Pass not claimed", () => {
    const design = readText("specs/backend/r5n-conference-sfu-video-attach-wire-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5n-conference-sfu-video-attach.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5n");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toContain("attachConferencePeersToSfuVideo");
    expect(design).not.toMatch(/SFU video Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("conference-attach-sfu-video");
    expect(recovery).toContain("R5n");
  });

  it("panel CTA + wire without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/voice/ConferenceRoomPanel.tsx");
    const wire = readText("apps/desktop-ui/src/voice/conference-sfu-video-wire.ts");
    expect(wire).toContain("attachConferencePeersToSfuVideo");
    expect(wire).toContain("sfuVideoClaimable: false");
    expect(panel).toContain('data-testid="conference-attach-sfu-video"');
    expect(panel).toContain('data-sfu-video-claimable="false"');
    expect(panel).toContain("attachConferencePeersToSfuVideo");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("lab soak never flips sfuVideoClaimable", () => {
    const result = runConferenceSfuVideoWireSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.videoSessionReady).toBe(true);
  });
});
