import { describe, expect, it } from "vitest";
import { p2CameraUsablePassProven, readP2CameraUsableArtifact } from "./p2-camera-usable-artifact";

describe("R5e P2 camera usable artifact", () => {
  it("reads retained P2 Pass soak · lab canvas unused", () => {
    const row = readP2CameraUsableArtifact();
    expect(row.present).toBe(true);
    expect(row.ok).toBe(true);
    expect(row.cameraAcquireOk).toBe(true);
    expect(row.videoUsableClaimable).toBe(true);
    expect(row.labCanvasNotUsed).toBe(true);
    expect(p2CameraUsablePassProven()).toBe(true);
  });
});
