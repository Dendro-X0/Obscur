/**
 * DCS4 — Plane A wipe/recreate sole-owner residual.
 * ProfileWipePorts resolve + PP2/AS2 recreate clear share one Plane A owner.
 * ≠ Soft L3 invent · ≠ Continuity Pass · ≠ remote sync Pass · ≠ gaClaimable.
 */

import {
  clearAccountSpineCrmOnIdentityRecreate,
  ACCOUNT_SPINE_CRM_AS2,
} from "./account-spine-crm-as2";
import { PP2_ORPHAN_CRM_CLEAR } from "./auth/orphan-crm-on-identity-recreate";
import {
  resolveDesktopUiProfileWipePorts,
  type ResolveProfileWipePortsParams,
  type ResolvedProfileWipePorts,
} from "./settings/resolve-profile-wipe-ports";
import type { ProfileWipePorts } from "./settings/profile-wipe-ports";

export const DCS4_ACCOUNT_SPINE_WIPE = true as const;
export const DCS4_ACCOUNT_SPINE_WIPE_STAMP = "dcs4" as const;
export const DCS4_ACCOUNT_SPINE_WIPE_NAMED_ASK =
  "DCS4 Plane A wipe/recreate sole-owner residual" as const;
export const DCS4_ACCOUNT_SPINE_WIPE_PROOF_GATE =
  "verify:dcs4-account-spine-wipe" as const;
export const DCS4_ACCOUNT_SPINE_WIPE_OWNER =
  "apps/desktop-ui/src/dcs4-account-spine-wipe.ts" as const;

export const DCS4_ACCOUNT_SPINE_WIPE_PASS_INVENT = false as const;
export const DCS4_ACCOUNT_SPINE_WIPE_SOFT_L3_INVENT = false as const;
export const DCS4_ACCOUNT_SPINE_WIPE_CONTINUITY_PASS_INVENT = false as const;
export const DCS4_ACCOUNT_SPINE_WIPE_REMOTE_SYNC_PASS_INVENT = false as const;
export const DCS4_ACCOUNT_SPINE_WIPE_GA_CLAIMABLE_INVENT = false as const;
export const DCS4_ACCOUNT_SPINE_WIPE_ASK_ENV = false as const;
export const DCS4_ACCOUNT_SPINE_WIPE_MAIN_SHELL_DUMP = false as const;

export const DCS4_ACCOUNT_SPINE_WIPE_PARENTS = [
  "default-completion-sequence",
  "session-checkpoint-2026-12-14-dcs3-remote-sync-readiness",
  "pp2-orphan-crm-clear",
  "account-spine-crm-as2",
  "r26-remaster-profile-wipe",
] as const;

/** Plane A — wipe + recreate residue ops (protocol-blind). */
export const DCS4_ACCOUNT_SPINE_WIPE_PLANE_A_OPS = [
  "wipeLocalData",
  "clearResidueOnIdentityRecreate",
] as const;

/**
 * Plane B / unpaid — must not own wipe boundaries or invent Pass from Settings wipe.
 */
export const DCS4_ACCOUNT_SPINE_WIPE_NOT_PASS = [
  "soft_l3_session_wipe_as_pass",
  "continuity_pass_claim",
  "remote_sync_pass_claim",
  "chat_protocol_owns_wipe_boundary",
  "peer_remote_wipe",
] as const;

export type AccountSpineWipePorts = Readonly<{
  ports: ProfileWipePorts;
  source: ResolvedProfileWipePorts["source"];
  /** Always true when resolved through DCS4 — Plane A wipe owner stamp. */
  planeAWipeOwner: true;
  stamp: typeof DCS4_ACCOUNT_SPINE_WIPE_STAMP;
  softL3Invent: false;
}>;

/** Sole remaster resolve path for ProfileWipePorts under DCS4. */
export const resolveAccountSpineWipePorts = (
  params: ResolveProfileWipePortsParams,
): AccountSpineWipePorts => {
  const resolved = resolveDesktopUiProfileWipePorts(params);
  return {
    ports: resolved.ports,
    source: resolved.source,
    planeAWipeOwner: true,
    stamp: DCS4_ACCOUNT_SPINE_WIPE_STAMP,
    softL3Invent: false,
  };
};

/** Re-export AS2 recreate clear — same Plane A wipe/recreate graph. */
export const clearAccountSpineWipeResidueOnIdentityRecreate =
  clearAccountSpineCrmOnIdentityRecreate;

export type AccountSpineWipeReadiness = Readonly<{
  dcs4: true;
  pp2Child: boolean;
  as2Child: boolean;
  planeAWipeOwner: true;
  softL3Invent: false;
  continuityPassInvent: false;
  remoteSyncPassInvent: false;
  honesty: string;
}>;

export const evaluateAccountSpineWipeReadiness = (): AccountSpineWipeReadiness => {
  const pp2Child = PP2_ORPHAN_CRM_CLEAR === true;
  const as2Child = ACCOUNT_SPINE_CRM_AS2 === true;
  const ready = pp2Child && as2Child && DCS4_ACCOUNT_SPINE_WIPE === true;
  return {
    dcs4: true,
    pp2Child,
    as2Child,
    planeAWipeOwner: true,
    softL3Invent: false,
    continuityPassInvent: false,
    remoteSyncPassInvent: false,
    honesty: ready
      ? `DCS4 L1 · Plane A wipe/recreate owner (${DCS4_ACCOUNT_SPINE_WIPE_STAMP}) · PP2+AS2 children · Soft L3 invent false`
      : "DCS4 incomplete · PP2/AS2 parents unpaid · Soft L3 invent false",
  };
};
