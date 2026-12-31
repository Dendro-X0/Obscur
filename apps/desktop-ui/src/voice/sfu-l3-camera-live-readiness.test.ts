import { describe, expect, it } from "vitest";
import { evaluateSfuL3CameraLiveReadiness } from "./sfu-l3-camera-live-readiness";

describe("evaluateSfuL3CameraLiveReadiness", () => {
  it("Incomplete when camera or live missing · claimable false", () => {
    const readiness = evaluateSfuL3CameraLiveReadiness({
      cameraAcquireOk: false,
      liveOperatorOk: false,
      labOnlyOperator: false,
      operatorUrlPresent: false,
      videoSessionReady: true,
      liveProbeBlocked: false,
    });
    expect(readiness.classification).toBe("Incomplete");
    expect(readiness.sfuVideoClaimable).toBe(false);
    expect(readiness.detail).toContain("≠ invent SFU video Pass");
  });

  it("Incomplete for lab-only operator even with camera + session", () => {
    const readiness = evaluateSfuL3CameraLiveReadiness({
      cameraAcquireOk: true,
      liveOperatorOk: false,
      labOnlyOperator: true,
      operatorUrlPresent: true,
      videoSessionReady: true,
      liveProbeBlocked: false,
    });
    expect(readiness.classification).toBe("Incomplete");
    expect(readiness.liveOk).toBe(false);
    expect(readiness.sfuVideoClaimable).toBe(false);
  });

  it("Blocked when live probe fails on non-lab URL", () => {
    const readiness = evaluateSfuL3CameraLiveReadiness({
      cameraAcquireOk: true,
      liveOperatorOk: false,
      labOnlyOperator: false,
      operatorUrlPresent: true,
      videoSessionReady: true,
      liveProbeBlocked: true,
    });
    expect(readiness.classification).toBe("Blocked");
    expect(readiness.sfuVideoClaimable).toBe(false);
  });

  it("Landed path when camera + live + session · still claimable false", () => {
    const readiness = evaluateSfuL3CameraLiveReadiness({
      cameraAcquireOk: true,
      liveOperatorOk: true,
      labOnlyOperator: false,
      operatorUrlPresent: true,
      videoSessionReady: true,
      liveProbeBlocked: false,
    });
    expect(readiness.classification).toBe("Landed");
    expect(readiness.sfuVideoClaimable).toBe(false);
    expect(readiness.detail).toContain("sfuVideoClaimable false");
  });
});
