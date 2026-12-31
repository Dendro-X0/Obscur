import { describe, expect, it, vi } from "vitest";
import { createLabSfuPorts } from "./sfu-ports";
import { runSfuL3CameraLiveProve } from "./sfu-l3-camera-live-prove";

const mockCameraOk = {
  enumerate: async () => [
    { kind: "videoinput", deviceId: "cam", label: "Cam", groupId: "g" } as MediaDeviceInfo,
    { kind: "audioinput", deviceId: "mic", label: "Mic", groupId: "g" } as MediaDeviceInfo,
  ],
  requestStream: async () => ({
    ok: true as const,
    stream: {
      getVideoTracks: () => [{ readyState: "live" as const, stop: () => undefined }],
      getTracks: () => [{ stop: () => undefined }],
    } as unknown as MediaStream,
  }),
};

const mockCameraFail = {
  enumerate: async () => [],
  requestStream: async () => ({
    ok: false as const,
    reasonCode: "permission_denied" as const,
    errorName: "NotAllowedError",
  }),
};

describe("runSfuL3CameraLiveProve", () => {
  it("Incomplete without operator URL · claimable false", async () => {
    const ports = createLabSfuPorts();
    const result = await runSfuL3CameraLiveProve({
      ports,
      camera: mockCameraOk,
      fetchImpl: vi.fn() as unknown as typeof fetch,
    });
    expect(result.readiness.classification).toBe("Incomplete");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.cameraAcquireOk).toBe(true);
    expect(result.videoSessionReady).toBe(true);
    expect(result.live.reasonCode).toBe("missing_url");
  });

  it("Incomplete for lab-only URL · claimable false", async () => {
    const ports = createLabSfuPorts({ operatorUrl: "https://sfu.lab.local" });
    const result = await runSfuL3CameraLiveProve({
      ports,
      camera: mockCameraOk,
      fetchImpl: vi.fn() as unknown as typeof fetch,
    });
    expect(result.readiness.classification).toBe("Incomplete");
    expect(result.live.labOnly).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
  });

  it("Landed path with camera + live + session · still claimable false", async () => {
    const ports = createLabSfuPorts({
      operatorUrl: "https://sfu.operator.example/health",
    });
    const fetchImpl = vi.fn(async () => new Response("ok", { status: 200 }));
    const result = await runSfuL3CameraLiveProve({
      ports,
      camera: mockCameraOk,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result.readiness.classification).toBe("Landed");
    expect(result.ok).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.live.live).toBe(true);
  });

  it("Incomplete when camera fails · live ok", async () => {
    const ports = createLabSfuPorts({
      operatorUrl: "https://sfu.operator.example",
    });
    const fetchImpl = vi.fn(async () => new Response("ok", { status: 200 }));
    const result = await runSfuL3CameraLiveProve({
      ports,
      camera: mockCameraFail,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result.cameraAcquireOk).toBe(false);
    expect(result.readiness.classification).toBe("Incomplete");
    expect(result.sfuVideoClaimable).toBe(false);
  });
});
