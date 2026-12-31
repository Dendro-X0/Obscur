/**
 * R5e — read P2 camera usable soak artifact (docs/handoffs).
 * When Pass · remaster may claim 1:1 video usable · ≠ conference.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type P2CameraUsableArtifactSummary = Readonly<{
  present: boolean;
  ok: boolean;
  cameraAcquireOk: boolean;
  videoUsableClaimable: boolean;
  labCanvasNotUsed: boolean;
}>;

const REPO_FROM_VOICE = join(__dirname, "..", "..", "..", "..");
const ARTIFACT = join(REPO_FROM_VOICE, "docs/handoffs/p2-camera-usable-soak-latest.json");

export const readP2CameraUsableArtifact = (
  artifactPath: string = ARTIFACT,
): P2CameraUsableArtifactSummary => {
  if (!existsSync(artifactPath)) {
    return {
      present: false,
      ok: false,
      cameraAcquireOk: false,
      videoUsableClaimable: false,
      labCanvasNotUsed: false,
    };
  }
  try {
    const raw = JSON.parse(readFileSync(artifactPath, "utf8")) as Record<string, unknown>;
    const ok = raw.ok === true && raw.classification === "Pass";
    const cameraAcquireOk = raw.cameraAcquireOk === true;
    const videoUsableClaimable = raw.videoUsableClaimable === true;
    const labCanvasNotUsed = raw.labCanvasNotUsed === true;
    return {
      present: true,
      ok,
      cameraAcquireOk,
      videoUsableClaimable,
      labCanvasNotUsed,
    };
  } catch {
    return {
      present: true,
      ok: false,
      cameraAcquireOk: false,
      videoUsableClaimable: false,
      labCanvasNotUsed: false,
    };
  }
};

/** True when P2 packaged/WebView2 soak Pass proves camera path (no lab canvas). */
export const p2CameraUsablePassProven = (
  artifactPath?: string,
): boolean => {
  const row = readP2CameraUsableArtifact(artifactPath);
  return row.ok && row.cameraAcquireOk && row.videoUsableClaimable && row.labCanvasNotUsed;
};
