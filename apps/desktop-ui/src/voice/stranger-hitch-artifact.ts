/**
 * R5f — read stranger hitch soak artifact (docs/handoffs).
 * When Pass · remaster may claim stranger hitch · ≠ conference.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type StrangerHitchArtifactSummary = Readonly<{
  present: boolean;
  ok: boolean;
  strangerHitchClaimable: boolean;
  carrierPathUsed: boolean;
  labBusNotUsed: boolean;
}>;

const REPO_FROM_VOICE = join(__dirname, "..", "..", "..", "..");
const ARTIFACT = join(REPO_FROM_VOICE, "docs/handoffs/r5f-stranger-hitch-soak-latest.json");

export const readStrangerHitchArtifact = (
  artifactPath: string = ARTIFACT,
): StrangerHitchArtifactSummary => {
  if (!existsSync(artifactPath)) {
    return {
      present: false,
      ok: false,
      strangerHitchClaimable: false,
      carrierPathUsed: false,
      labBusNotUsed: false,
    };
  }
  try {
    const raw = JSON.parse(readFileSync(artifactPath, "utf8")) as Record<string, unknown>;
    const ok = raw.ok === true && raw.classification === "Pass";
    return {
      present: true,
      ok,
      strangerHitchClaimable: raw.strangerHitchClaimable === true,
      carrierPathUsed: raw.carrierPathUsed === true,
      labBusNotUsed: raw.labBusNotUsed === true,
    };
  } catch {
    return {
      present: true,
      ok: false,
      strangerHitchClaimable: false,
      carrierPathUsed: false,
      labBusNotUsed: false,
    };
  }
};

export const strangerHitchPassProven = (artifactPath?: string): boolean => {
  const row = readStrangerHitchArtifact(artifactPath);
  return row.ok && row.strangerHitchClaimable && row.carrierPathUsed && row.labBusNotUsed;
};
