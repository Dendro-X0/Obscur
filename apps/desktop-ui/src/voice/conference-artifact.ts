/**
 * R5g — read conference mesh soak artifact.
 * When Pass · remaster may claim small-group voice conference · ≠ SFU video.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type ConferenceArtifactSummary = Readonly<{
  present: boolean;
  ok: boolean;
  conferenceClaimable: boolean;
  pairwiseLegsOk: number;
  sfuVideoClaimable: boolean;
}>;

const REPO_FROM_VOICE = join(__dirname, "..", "..", "..", "..");
const ARTIFACT = join(REPO_FROM_VOICE, "docs/handoffs/r5g-conference-mesh-soak-latest.json");

export const readConferenceArtifact = (
  artifactPath: string = ARTIFACT,
): ConferenceArtifactSummary => {
  if (!existsSync(artifactPath)) {
    return {
      present: false,
      ok: false,
      conferenceClaimable: false,
      pairwiseLegsOk: 0,
      sfuVideoClaimable: false,
    };
  }
  try {
    const raw = JSON.parse(readFileSync(artifactPath, "utf8")) as Record<string, unknown>;
    const ok = raw.ok === true && raw.classification === "Pass";
    return {
      present: true,
      ok,
      conferenceClaimable: raw.conferenceClaimable === true,
      pairwiseLegsOk: typeof raw.pairwiseLegsOk === "number" ? raw.pairwiseLegsOk : 0,
      sfuVideoClaimable: raw.sfuVideoClaimable === true,
    };
  } catch {
    return {
      present: true,
      ok: false,
      conferenceClaimable: false,
      pairwiseLegsOk: 0,
      sfuVideoClaimable: false,
    };
  }
};

export const conferencePassProven = (artifactPath?: string): boolean => {
  const row = readConferenceArtifact(artifactPath);
  return row.ok && row.conferenceClaimable && row.pairwiseLegsOk >= 3 && row.sfuVideoClaimable === false;
};
