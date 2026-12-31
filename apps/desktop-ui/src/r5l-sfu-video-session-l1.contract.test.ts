import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { createLabSfuPorts } from "./voice/sfu-ports";
import { runSfuVideoSessionLabSoak } from "./voice/sfu-video-session-soak";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5l M3 SFU video session L1 contract", () => {
  it("design locks L1 session · Pass not claimed", () => {
    const design = readText("specs/backend/r5l-sfu-video-session-l1-design-2026-11.md");
    expect(design).toContain("video session");
    expect(design).toContain("sfuVideoClaimable false");
    expect(design).toMatch(/Pass not claimed|not claimed/i);
    expect(design).toContain("setVideoAttached");
  });

  it("core-ops charter keeps Tor/DHT unsupported · no Verified invent", () => {
    const charter = readText("specs/backend/core-ops-acceleration-charter-2026-11.md");
    expect(charter).toMatch(/not supported/i);
    expect(charter).toContain("Tor");
    expect(charter).toContain("DHT");
    expect(charter).toContain("R5l");
  });

  it("lab soak never flips sfuVideoClaimable", () => {
    const result = runSfuVideoSessionLabSoak();
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    const sfu = createLabSfuPorts({ operatorUrl: "https://sfu.example.local" });
    expect(sfu.getStatus().sfuVideoClaimable).toBe(false);
  });

  it("Settings honesty keeps claimable false after R5l", () => {
    const panel = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    expect(panel).toContain("data-sfu-video-claimable=\"false\"");
    expect(panel).toContain("SFU video Pass not claimed");
    expect(panel).toContain("videoSessionReady");
  });
});
