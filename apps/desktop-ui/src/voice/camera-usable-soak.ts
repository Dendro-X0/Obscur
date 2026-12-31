/**
 * P2 — camera usable L2 soak (remaster).
 * Lab canvas ≠ Pass · device listed ≠ usable · ≠ conference invent.
 */

import { probeMediaDevices, type EnumerateMediaDevicesFn } from "./camera-device-probe";
import {
  requestMediaStream,
  stopMediaStream,
  type MediaAccessReasonCode,
  type RequestMediaStreamFn,
} from "./media-access";
import {
  evaluateMediaPartialReadiness,
  remasterMediaPartialReadinessInput,
  type MediaPartialReadiness,
} from "./media-partial-readiness";

export type CameraUsableSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Partial" | "Blocked";
  blockReason: "unsupported" | "no_camera_device" | "camera_acquire_failed" | null;
  videoUsableClaimable: boolean;
  cameraDevicePresent: boolean;
  cameraAcquireOk: boolean;
  cameraReasonCode: MediaAccessReasonCode | null;
  videoInputCount: number;
  labCanvasNotUsed: true;
  readiness: MediaPartialReadiness;
  detail: string;
}>;

export type RunCameraUsableSoakParams = Readonly<{
  enumerate?: EnumerateMediaDevicesFn;
  requestStream?: RequestMediaStreamFn;
  /** Remaster R5 surface already Landed — default true for this band. */
  hasVideoSurface?: boolean;
}>;

export const runCameraUsableSoak = async (
  params: RunCameraUsableSoakParams = {},
): Promise<CameraUsableSoakResult> => {
  const request = params.requestStream ?? requestMediaStream;
  const hasVideoSurface = params.hasVideoSurface !== false;
  const probe = await probeMediaDevices(params.enumerate);
  const cameraDevicePresent = probe.hasCameraDevicePresent;
  const videoInputCount = probe.videoInputCount;

  const video = await request({ kind: "camera" });
  if (!video.ok) {
    const reason = video.reasonCode;
    const unsupported = reason === "unsupported";
    const classification = unsupported ? "Blocked" : "Partial";
    const blockReason = unsupported
      ? "unsupported"
      : cameraDevicePresent
        ? "camera_acquire_failed"
        : "no_camera_device";
    const readiness = evaluateMediaPartialReadiness(remasterMediaPartialReadinessInput({
      hasCameraDevicePresent: cameraDevicePresent,
      hasCameraUsable: false,
      hasMicDevicePresent: probe.hasMicDevicePresent,
      hasVideoSurface,
    }));
    return {
      ok: false,
      classification,
      blockReason,
      videoUsableClaimable: false,
      cameraDevicePresent,
      cameraAcquireOk: false,
      cameraReasonCode: reason,
      videoInputCount,
      labCanvasNotUsed: true,
      readiness,
      detail:
        `Camera usable ${classification} (${blockReason}) · reason=${reason} · devicePresent=${cameraDevicePresent} · ≠ invent video usable Pass · lab canvas not used`,
    };
  }

  const track = video.stream.getVideoTracks()[0] ?? null;
  const cameraAcquireOk = Boolean(track && track.readyState !== "ended");
  stopMediaStream(video.stream);

  if (!cameraAcquireOk) {
    const readiness = evaluateMediaPartialReadiness(remasterMediaPartialReadinessInput({
      hasCameraDevicePresent: cameraDevicePresent,
      hasCameraUsable: false,
      hasMicDevicePresent: probe.hasMicDevicePresent,
      hasVideoSurface,
    }));
    return {
      ok: false,
      classification: "Partial",
      blockReason: "camera_acquire_failed",
      videoUsableClaimable: false,
      cameraDevicePresent,
      cameraAcquireOk: false,
      cameraReasonCode: "unavailable",
      videoInputCount,
      labCanvasNotUsed: true,
      readiness,
      detail:
        "Camera usable Partial (no live video track) · ≠ invent video usable Pass · lab canvas not used",
    };
  }

  const videoUsableClaimable = hasVideoSurface && cameraAcquireOk;
  const readiness = evaluateMediaPartialReadiness(remasterMediaPartialReadinessInput({
    hasCameraDevicePresent: cameraDevicePresent || true,
    hasCameraUsable: true,
    hasMicDevicePresent: probe.hasMicDevicePresent,
    hasVideoSurface,
  }));

  return {
    ok: true,
    classification: "Pass",
    blockReason: null,
    videoUsableClaimable,
    cameraDevicePresent: cameraDevicePresent || true,
    cameraAcquireOk: true,
    cameraReasonCode: null,
    videoInputCount: Math.max(videoInputCount, 1),
    labCanvasNotUsed: true,
    readiness,
    detail:
      "Camera usable L2 Pass — live video track acquired · lab canvas not used · conference still not claimed",
  };
};
