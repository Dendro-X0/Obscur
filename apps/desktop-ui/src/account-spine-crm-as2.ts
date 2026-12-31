/**
 * AS2 — Plane A CRM sole owner (account spine).
 * TrustPorts / CrmStorePorts own the local relationship graph.
 * Invite/session wire (H-dc deliver, Soft L3 crypto) is Plane B — consumes CRM, does not own residue.
 * ≠ Soft L3 invent · ≠ Continuity Pass · ≠ invent contacts from vanity · ≠ gaClaimable.
 */

import {
  clearOrphanCrmOnIdentityRecreate,
  PP2_ORPHAN_CRM_CLEAR,
  PP2_STAMP,
  type ClearOrphanCrmResult,
} from "./auth/orphan-crm-on-identity-recreate";
import {
  resolveDesktopUiTrustPorts,
  type ResolveTrustPortsParams,
  type ResolvedTrustPorts,
} from "./trust/resolve-trust-ports";
import type { TrustPorts } from "./trust/ports";

export const ACCOUNT_SPINE_CRM_AS2 = true as const;
export const ACCOUNT_SPINE_CRM_AS2_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_CRM_AS2_SOFT_L3_INVENT = false as const;
export const ACCOUNT_SPINE_CRM_AS2_CONTINUITY_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_CRM_AS2_GA_CLAIMABLE_INVENT = false as const;
export const ACCOUNT_SPINE_CRM_AS2_INVENT_CONTACTS = false as const;
export const ACCOUNT_SPINE_CRM_AS2_MAIN_SHELL_DUMP = false as const;

export const ACCOUNT_SPINE_CRM_AS2_NAMED_ASK = "AS2" as const;
export const ACCOUNT_SPINE_CRM_AS2_PROOF_GATE = "verify:as2-account-spine-crm" as const;
export const ACCOUNT_SPINE_CRM_AS2_OWNER =
  "apps/desktop-ui/src/account-spine-crm-as2.ts" as const;
export const ACCOUNT_SPINE_CRM_AS2_STAMP = "as2" as const;

export const ACCOUNT_SPINE_CRM_AS2_PARENTS = [
  "account-spine-as1",
  "pp2-orphan-crm-clear",
] as const;

/** Plane A — relationship graph ops (device-local CRM). */
export const ACCOUNT_SPINE_CRM_PLANE_A_OPS = [
  "listEdges",
  "upsertPeer",
  "setBlocked",
  "unblockPeer",
  "removePeer",
  "leavePeer",
  "mutePeer",
  "unmutePeer",
  "setPeerLabel",
  "resolvePeerByLabel",
  "findPeersByLabelQuery",
  "clearResidueOnIdentityRecreate",
] as const;

/**
 * Plane B — communication wire that may *mutate* CRM as a side effect.
 * Delivery / Soft L3 session ≠ CRM ownership.
 */
export const ACCOUNT_SPINE_CRM_PLANE_B_WIRE = [
  "sendTrustRequest",
  "acceptTrustInvite",
  "ingestTrustInvitePlaintext",
  "soft_l3_session",
  "home_envelope_deliver",
] as const;

export type AccountSpineCrmPorts = Readonly<{
  ports: TrustPorts;
  source: ResolvedTrustPorts["source"];
  /** Always true when resolved through AS2 — Plane A owner stamp. */
  planeACrmOwner: true;
  stamp: typeof ACCOUNT_SPINE_CRM_AS2_STAMP;
}>;

/** Sole resolve path for remaster CRM TrustPorts under AS2. */
export const resolveAccountSpineCrmPorts = (
  params: ResolveTrustPortsParams,
): AccountSpineCrmPorts => {
  const resolved = resolveDesktopUiTrustPorts(params);
  return {
    ports: resolved.ports,
    source: resolved.source,
    planeACrmOwner: true,
    stamp: ACCOUNT_SPINE_CRM_AS2_STAMP,
  };
};

/**
 * AS2 — clear Plane A CRM residue for this profile (PP2 child).
 * Call on identity recreate · ≠ invent Soft L3 · ≠ Continuity Pass.
 */
export const clearAccountSpineCrmOnIdentityRecreate = (
  params: Readonly<{
    profileId: string;
    previousPublicKeyHex: string | null;
    nextPublicKeyHex: string;
    wipeNativeProfile?: () => Promise<boolean>;
  }>,
): Promise<ClearOrphanCrmResult> => clearOrphanCrmOnIdentityRecreate(params);

export type AccountSpineCrmReadiness = Readonly<{
  as2: true;
  pp2Child: boolean;
  planeACrmOwner: true;
  softL3Invent: false;
  inventContacts: false;
  honesty: string;
}>;

export const evaluateAccountSpineCrmReadiness = (): AccountSpineCrmReadiness => {
  const pp2Child = PP2_ORPHAN_CRM_CLEAR === true;
  return {
    as2: true,
    pp2Child,
    planeACrmOwner: true,
    softL3Invent: false,
    inventContacts: false,
    honesty: pp2Child
      ? `AS2 L1 · Plane A CRM owner (${ACCOUNT_SPINE_CRM_AS2_STAMP}) · child ${PP2_STAMP} · Soft L3 invent false · vanity ≠ contact`
      : "AS2 incomplete · PP2 child unpaid · Soft L3 invent false",
  };
};
