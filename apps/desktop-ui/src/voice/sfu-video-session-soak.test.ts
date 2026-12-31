import { describe, expect, it } from "vitest";
import { runSfuVideoSessionLabSoak } from "./sfu-video-session-soak";

describe("R5l SFU video session soak", () => {
  it("two peers attach · videoSessionReady · sfuVideoClaimable false", () => {
    const result = runSfuVideoSessionLabSoak();
    expect(result.ok).toBe(true);
    expect(result.status.videoSessionReady).toBe(true);
    expect(result.status.videoAttachedPeerIds).toHaveLength(2);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.status.sfuVideoClaimable).toBe(false);
    expect(result.detail).toContain("SFU video Pass not claimed");
  });
});
