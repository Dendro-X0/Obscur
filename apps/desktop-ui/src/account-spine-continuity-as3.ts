/**
 * AS3 — Continuity as Plane A account I/O (account spine).
 * Import / export / enroll / revoke are device-local account features — not chat-protocol sync.
 * ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ remote sync Pass · ≠ gaClaimable.
 */

import {
  resolveDesktopUiContinuityPorts,
  type ResolveContinuityPortsParams,
  type ResolvedContinuityPorts,
} from "./continuity/resolve-continuity-ports";
import type { ContinuityPorts } from "./continuity/ports";
import {
  STRANGER_FIRST_IMPRESSION_WAVE5_CONTINUITY,
  STRANGER_FIRST_IMPRESSION_WAVE5_STAMP,
} from "./stranger-first-impression-wave5-continuity";

export const ACCOUNT_SPINE_CONTINUITY_AS3 = true as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_CONTINUITY_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_SOFT_L3_INVENT = false as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_REMOTE_SYNC_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_GA_CLAIMABLE_INVENT = false as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_LIVE_DELTA_SYNC_INVENT = false as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_MAIN_SHELL_DUMP = false as const;

export const ACCOUNT_SPINE_CONTINUITY_AS3_NAMED_ASK = "AS3" as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_PROOF_GATE =
  "verify:as3-account-spine-continuity" as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_OWNER =
  "apps/desktop-ui/src/account-spine-continuity-as3.ts" as const;
export const ACCOUNT_SPINE_CONTINUITY_AS3_STAMP = "as3" as const;

export const ACCOUNT_SPINE_CONTINUITY_AS3_PARENTS = [
  "account-spine-as1",
  "account-spine-crm-as2",
  "stranger-first-impression-wave5-continuity",
] as const;

/** Plane A — account backup / restore / device registry (protocol-blind). */
export const ACCOUNT_SPINE_CONTINUITY_PLANE_A_OPS = [
  "getHonesty",
  "getInventory",
  "exportSealedSnapshot",
  "importSealedSnapshot",
  "publishSealedSnapshotToHome",
  "restoreSealedSnapshotFromHome",
  "createDeviceTransferOffer",
  "acceptDeviceTransferOffer",
  "listLinkedDevices",
  "enrollThisDevice",
  "revokeLinkedDevice",
] as const;

/**
 * Adjacent / unpaid — must not be framed as Continuity Pass or chat-network sync.
 * Live delta / peer grant delivery / Soft L3 remain unpaid invents.
 */
export const ACCOUNT_SPINE_CONTINUITY_NOT_PASS = [
  "live_delta_sync",
  "remote_account_sync_carrier",
  "soft_l3_session",
  "chat_protocol_backfill_as_crm",
  "continuity_pass_claim",
] as const;

export type AccountSpineContinuityPorts = Readonly<{
  ports: ContinuityPorts;
  source: ResolvedContinuityPorts["source"];
  /** Always true when resolved through AS3 — Plane A account I/O owner. */
  planeAAccountIo: true;
  stamp: typeof ACCOUNT_SPINE_CONTINUITY_AS3_STAMP;
  continuityPassInvent: false;
}>;

/** Sole remaster resolve path for ContinuityPorts under AS3. */
export const resolveAccountSpineContinuityPorts = (
  params: ResolveContinuityPortsParams,
): AccountSpineContinuityPorts => {
  const resolved = resolveDesktopUiContinuityPorts(params);
  return {
    ports: resolved.ports,
    source: resolved.source,
    planeAAccountIo: true,
    stamp: ACCOUNT_SPINE_CONTINUITY_AS3_STAMP,
    continuityPassInvent: false,
  };
};

export type AccountSpineContinuityReadiness = Readonly<{
  as3: true;
  sfi5Child: boolean;
  planeAAccountIo: true;
  continuityPassInvent: false;
  remoteSyncPassInvent: false;
  liveDeltaSyncInvent: false;
  honesty: string;
}>;

export const evaluateAccountSpineContinuityReadiness = (): AccountSpineContinuityReadiness => {
  const sfi5Child = STRANGER_FIRST_IMPRESSION_WAVE5_CONTINUITY === true;
  return {
    as3: true,
    sfi5Child,
    planeAAccountIo: true,
    continuityPassInvent: false,
    remoteSyncPassInvent: false,
    liveDeltaSyncInvent: false,
    honesty: sfi5Child
      ? `AS3 L1 · Plane A Continuity I/O (${ACCOUNT_SPINE_CONTINUITY_AS3_STAMP}) · child ${STRANGER_FIRST_IMPRESSION_WAVE5_STAMP} · Continuity Pass invent false`
      : "AS3 incomplete · SFI5 child unpaid · Continuity Pass invent false",
  };
};
