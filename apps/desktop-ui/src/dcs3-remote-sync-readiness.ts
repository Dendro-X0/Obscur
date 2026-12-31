/**
 * DCS3 — Account-spine remote-sync readiness.
 * Parent: DCS2 · AS4/AS4b · dual-device bus · same-identity product path.
 * Named remote sync Pass (2026-12-26) · invent Soft L3 / Continuity / gaClaimable false.
 */

import {
  ACCOUNT_SPINE_SYNC_AS4,
  ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
  ACCOUNT_SPINE_SYNC_AS4_LIVE,
  ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS,
  ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_INVENT,
  evaluateAccountSpineSyncReadiness,
} from "./account-spine-sync-as4";

export const DCS3_REMOTE_SYNC_READINESS = true as const;
export const DCS3_REMOTE_SYNC_READINESS_STAMP = "dcs3" as const;
export const DCS3_REMOTE_SYNC_READINESS_NAMED_ASK =
  "DCS3 account-spine remote-sync readiness" as const;
export const DCS3_REMOTE_SYNC_READINESS_PROOF_GATE =
  "verify:dcs3-remote-sync-readiness" as const;
export const DCS3_REMOTE_SYNC_READINESS_OWNER =
  "apps/desktop-ui/src/dcs3-remote-sync-readiness.ts" as const;

export const DCS3_REMOTE_SYNC_READINESS_PASS_INVENT = false as const;
export const DCS3_REMOTE_SYNC_READINESS_REMOTE_SYNC_PASS_INVENT = false as const;
export const DCS3_REMOTE_SYNC_READINESS_GA_CLAIMABLE_INVENT = false as const;
export const DCS3_REMOTE_SYNC_READINESS_ASK_ENV = false as const;
/** Dual-device + same-identity product path paid · remote sync Pass named. */
export const DCS3_REMOTE_SYNC_READINESS_DUAL_DEVICE_PASS_UNPAID = false as const;
/**
 * Gate B bus proof Landed — `sync.account-state.dual-device` native dual_profile
 * (A publish kind 30078 → B fetch).
 */
export const DCS3_DUAL_DEVICE_BUS_PROOF_LANDED = true as const;
export const DCS3_DUAL_DEVICE_BUS_PROOF_CAPABILITY =
  "sync.account-state.dual-device" as const;
export const DCS3_DUAL_DEVICE_BUS_PROOF_GATE =
  "verify:hlv-account-state-dual-device" as const;
/** Same-identity Continuity A→B + AS4b fetch · product path for Pass. */
export const DCS3_SAME_IDENTITY_PRODUCT_PROOF_LANDED = true as const;
export const DCS3_SAME_IDENTITY_PRODUCT_PROOF_CAPABILITY =
  "sync.account-state.same-identity" as const;
export const DCS3_SAME_IDENTITY_PRODUCT_PROOF_GATE =
  "verify:hlv-account-state-same-identity" as const;

export const DCS3_REMOTE_SYNC_READINESS_PARENTS = [
  "default-completion-sequence",
  "session-checkpoint-2026-12-14-dcs2-packaged-freshness",
  "account-spine-sync-as4",
  "as4b-account-spine-sync-live",
  "sync.account-state.dual-device",
  "sync.account-state.same-identity",
] as const;

export type Dcs3RemoteSyncBlockReason =
  | "none"
  | "as4_parents"
  | "dual_device_proof_unpaid";

export type Dcs3RemoteSyncReadiness = Readonly<{
  dcs3: true;
  as4DesignLanded: boolean;
  as4bLiveLanded: boolean;
  harnessReady: boolean;
  dualDeviceProofReady: boolean;
  sameIdentityProductProofReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: Dcs3RemoteSyncBlockReason;
  claimable: boolean;
  remoteSyncPass: boolean;
  remoteSyncPassInvent: false;
  detail: string;
}>;

/**
 * Pure readiness classifier.
 * Ready = AS4/AS4b L1 + dual-device bus · claimable follows named Pass stamp.
 */
export const evaluateDcs3RemoteSyncReadiness = (
  params?: Readonly<{
    dualDeviceProofReady?: boolean;
    sameIdentityProductProofReady?: boolean;
  }>,
): Dcs3RemoteSyncReadiness => {
  const as4 = evaluateAccountSpineSyncReadiness();
  const as4DesignLanded = as4.designLanded && ACCOUNT_SPINE_SYNC_AS4 === true;
  const as4bLiveLanded = as4.liveLanded && ACCOUNT_SPINE_SYNC_AS4_LIVE === true;
  const harnessReady = as4DesignLanded && as4bLiveLanded;
  const dualDeviceProofReady =
    params?.dualDeviceProofReady ?? DCS3_DUAL_DEVICE_BUS_PROOF_LANDED;
  const sameIdentityProductProofReady =
    params?.sameIdentityProductProofReady ?? DCS3_SAME_IDENTITY_PRODUCT_PROOF_LANDED;

  if (!harnessReady) {
    return {
      dcs3: true,
      as4DesignLanded,
      as4bLiveLanded,
      harnessReady: false,
      dualDeviceProofReady: false,
      sameIdentityProductProofReady: false,
      classification: "Blocked",
      blockReason: "as4_parents",
      claimable: false,
      remoteSyncPass: false,
      remoteSyncPassInvent: false,
      detail:
        "DCS3 Blocked · AS4/AS4b parents unpaid · claimable false · remote sync Pass invent false",
    };
  }

  if (!dualDeviceProofReady) {
    return {
      dcs3: true,
      as4DesignLanded,
      as4bLiveLanded,
      harnessReady: true,
      dualDeviceProofReady: false,
      sameIdentityProductProofReady,
      classification: "Blocked",
      blockReason: "dual_device_proof_unpaid",
      claimable: false,
      remoteSyncPass: false,
      remoteSyncPassInvent: ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_INVENT,
      detail:
        "DCS3 L1 harness Ready · dual-device bus unpaid · claimable false · ≠ invent remote sync Pass",
    };
  }

  const passPaid =
    ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE
    && ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS
    && sameIdentityProductProofReady;

  return {
    dcs3: true,
    as4DesignLanded,
    as4bLiveLanded,
    harnessReady: true,
    dualDeviceProofReady: true,
    sameIdentityProductProofReady,
    classification: "Ready",
    blockReason: "none",
    claimable: passPaid,
    remoteSyncPass: passPaid,
    remoteSyncPassInvent: false,
    detail: passPaid
      ? "DCS3 Ready · dual-device bus + same-identity product path · remote sync Pass named · claimable true · Soft L3/Continuity/gaClaimable invent false"
      : "DCS3 L1 harness Ready · dual-device bus proof Landed · remote sync Pass unpaid · claimable false",
  };
};
