import { describe, expect, it } from "vitest";
import { probeCameraDevices, probeMediaDevices } from "./camera-device-probe";

describe("probeCameraDevices / probeMediaDevices", () => {
  it("reports camera present when videoinput listed", async () => {
    const result = await probeCameraDevices(async () => ([
      { kind: "audioinput", deviceId: "a", label: "", groupId: "" } as MediaDeviceInfo,
      { kind: "videoinput", deviceId: "cam", label: "Cam", groupId: "" } as MediaDeviceInfo,
    ]));
    expect(result).toEqual({
      videoInputCount: 1,
      hasCameraDevicePresent: true,
    });
  });

  it("reports absent when no videoinput", async () => {
    const result = await probeCameraDevices(async () => ([
      { kind: "audioinput", deviceId: "a", label: "", groupId: "" } as MediaDeviceInfo,
    ]));
    expect(result.hasCameraDevicePresent).toBe(false);
    expect(result.videoInputCount).toBe(0);
  });

  it("reports mic present when audioinput listed", async () => {
    const result = await probeMediaDevices(async () => ([
      { kind: "audioinput", deviceId: "a", label: "Mic", groupId: "" } as MediaDeviceInfo,
    ]));
    expect(result.hasMicDevicePresent).toBe(true);
    expect(result.audioInputCount).toBe(1);
    expect(result.hasCameraDevicePresent).toBe(false);
  });
});
