import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runCameraUsableSoak } from "./camera-usable-soak";
import type { MediaStreamRequestResult } from "./media-access";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/p2-camera-usable-soak-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/p2-camera-usable-soak-latest.md");

const fakeVideoTrack = (): MediaStreamTrack => ({
  kind: "video",
  id: "v1",
  label: "fake-cam",
  readyState: "live",
  enabled: true,
  muted: false,
  stop: () => undefined,
} as MediaStreamTrack);

const fakeVideoStream = (): MediaStream => ({
  getVideoTracks: () => [fakeVideoTrack()],
  getAudioTracks: () => [],
  getTracks: () => [fakeVideoTrack()],
} as unknown as MediaStream);

describe("P2 camera usable soak", () => {
  it("inject camera success → Pass · videoUsableClaimable · lab canvas unused", async () => {
    const result = await runCameraUsableSoak({
      enumerate: async () => ([
        { kind: "videoinput", deviceId: "cam1", label: "Cam", groupId: "g" } as MediaDeviceInfo,
      ]),
      requestStream: async () => ({ ok: true, stream: fakeVideoStream() }),
    });
    expect(result.classification).toBe("Pass");
    expect(result.ok).toBe(true);
    expect(result.cameraAcquireOk).toBe(true);
    expect(result.videoUsableClaimable).toBe(true);
    expect(result.labCanvasNotUsed).toBe(true);
    expect(result.readiness.criteria.find((row) => row.id === "camera_usable")?.state).toBe("met");
  });

  it("camera acquire fail with device present → Partial · never claimable", async () => {
    const result = await runCameraUsableSoak({
      enumerate: async () => ([
        { kind: "videoinput", deviceId: "cam1", label: "Cam", groupId: "g" } as MediaDeviceInfo,
      ]),
      requestStream: async (): Promise<MediaStreamRequestResult> => ({
        ok: false,
        reasonCode: "unavailable",
        errorName: "NotReadableError",
      }),
    });
    expect(result.classification).toBe("Partial");
    expect(result.videoUsableClaimable).toBe(false);
    expect(result.blockReason).toBe("camera_acquire_failed");
    expect(result.labCanvasNotUsed).toBe(true);
  });

  it("writes soak artifact from current env (Pass|Partial|Blocked)", async () => {
    const result = await runCameraUsableSoak();
    expect(result.labCanvasNotUsed).toBe(true);
    expect(result.videoUsableClaimable).toBe(result.ok && result.cameraAcquireOk);

    mkdirSync(dirname(OUT_JSON), { recursive: true });
    const capturedAt = new Date().toISOString();
    writeFileSync(OUT_JSON, `${JSON.stringify({ capturedAt, ...result }, null, 2)}\n`, "utf8");
    writeFileSync(
      OUT_MD,
      `# P2 camera usable soak

- Captured: ${capturedAt}
- Verdict: **${result.classification}**${result.blockReason ? ` (${result.blockReason})` : ""}
- videoUsableClaimable: ${result.videoUsableClaimable}
- cameraDevicePresent: ${result.cameraDevicePresent}
- cameraAcquireOk: ${result.cameraAcquireOk}
- cameraReasonCode: ${result.cameraReasonCode ?? "(none)"}
- videoInputCount: ${result.videoInputCount}
- labCanvasNotUsed: true
- Detail: ${result.detail}

## Readiness

- videoUsableClaimable: ${result.readiness.videoUsableClaimable}
- camera_usable: ${result.readiness.criteria.find((row) => row.id === "camera_usable")?.state ?? "n/a"}
- honesty: ${result.readiness.honesty}

## Non-claims

- Video usable marketing Pass invent from lab canvas
- Conference invent
- Tor Verified / productionDhtPass invent
`,
      "utf8",
    );
  }, 30_000);
});
