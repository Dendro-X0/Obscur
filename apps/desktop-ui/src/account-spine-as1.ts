/**
 * AS1 — remaster Account Spine · Plane A (protocol-blind).
 * Profiles · durable identity · auth · CRM residue wipe on recreate · local account I/O.
 * Communication protocols are Plane B and must not own identity authority.
 * ≠ Continuity Pass · ≠ Soft L3 invent · ≠ remote sync Pass · ≠ gaClaimable.
 */

import { PP1_DURABLE_IDENTITY, PP1_STAMP } from "./auth/durable-identity-appdata";
import { PP2_ORPHAN_CRM_CLEAR, PP2_STAMP } from "./auth/orphan-crm-on-identity-recreate";
import { ACCOUNT_SPINE_CRM_AS2_STAMP } from "./account-spine-crm-as2";
import { ACCOUNT_SPINE_CONTINUITY_AS3_STAMP } from "./account-spine-continuity-as3";
import { ACCOUNT_SPINE_SYNC_AS4_STAMP } from "./account-spine-sync-as4";
import { clearProfilesFaceChrome } from "./profiles/profiles-face-chrome";
import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "./settings/vite-settings-residue";

export const ACCOUNT_SPINE_AS1 = true as const;
export const ACCOUNT_SPINE_AS1_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_AS1_CONTINUITY_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_AS1_SOFT_L3_INVENT = false as const;
export const ACCOUNT_SPINE_AS1_REMOTE_SYNC_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_AS1_GA_CLAIMABLE_INVENT = false as const;
export const ACCOUNT_SPINE_AS1_MAIN_SHELL_DUMP = false as const;

export const ACCOUNT_SPINE_AS1_NAMED_ASK = "AS1" as const;
export const ACCOUNT_SPINE_AS1_PROOF_GATE = "verify:as1-account-spine" as const;
export const ACCOUNT_SPINE_AS1_OWNER =
  "apps/desktop-ui/src/account-spine-as1.ts" as const;
export const ACCOUNT_SPINE_AS1_STAMP = "as1" as const;

export const ACCOUNT_SPINE_AS1_LAW =
  "docs/program/account-spine-plane-a-law-2026-12.md" as const;

export const ACCOUNT_SPINE_AS1_CHILDREN = [
  PP1_STAMP,
  PP2_STAMP,
  ACCOUNT_SPINE_CRM_AS2_STAMP,
  ACCOUNT_SPINE_CONTINUITY_AS3_STAMP,
  ACCOUNT_SPINE_SYNC_AS4_STAMP,
] as const;

export const ACCOUNT_SPINE_AS1_PLANE_A = [
  "profiles",
  "sandboxed_storage",
  "auth_unlock",
  "durable_identity",
  "crm_local_graph",
  "local_import_export",
  "account_sync_carrier_live_remote_sync_pass_named",
] as const;

export const ACCOUNT_SPINE_AS1_PLANE_B = [
  "obscur_nostr",
  "matrix",
  "private_dc",
  "tor_paths",
  "soft_l3_sessions",
] as const;

export type AccountSpineReadiness = Readonly<{
  planeALaw: true;
  pp1DurableIdentity: boolean;
  pp2OrphanCrmClear: boolean;
  /** L1 spine stamp present — Continuity/sync Pass unpaid. */
  l1Spine: boolean;
  continuityPassInvent: false;
  remoteSyncPassInvent: false;
  honesty: string;
}>;

export const evaluateAccountSpineReadiness = (): AccountSpineReadiness => {
  const pp1 = PP1_DURABLE_IDENTITY === true;
  const pp2 = PP2_ORPHAN_CRM_CLEAR === true;
  const l1Spine = pp1 && pp2 && ACCOUNT_SPINE_AS1 === true;
  return {
    planeALaw: true,
    pp1DurableIdentity: pp1,
    pp2OrphanCrmClear: pp2,
    l1Spine,
    continuityPassInvent: false,
    remoteSyncPassInvent: false,
    honesty: l1Spine
      ? "AS1 L1 · Plane A law + PP1/PP2 children · Continuity/sync Pass invent false · protocols are Plane B"
      : "AS1 incomplete · PP1/PP2 children unpaid · Continuity/sync Pass invent false",
  };
};

/**
 * AS1 — bind Settings face to durable identity pubkey (Plane A).
 * New/changed pubkey → clear local face residue (name/avatar/friend code)
 * so create/recreate does not inherit the prior account's Identity chrome.
 * Does not invent CRM contacts · Continuity Pass invent false.
 */
export const bindAccountSpineIdentityFace = (params: Readonly<{
  profileId: string;
  publicKeyHex: string;
}>): void => {
  const pubkey = params.publicKeyHex.trim().toLowerCase();
  if (!pubkey) {
    return;
  }
  const current = readViteSettingsResidue(params.profileId);
  const priorBound = (current.boundIdentityPublicKeyHex ?? "").trim().toLowerCase();
  const identityChanged = priorBound !== pubkey;
  writeViteSettingsResidue(params.profileId, {
    ...current,
    ...(identityChanged
      ? {
        displayName: "",
        username: "",
        avatarUrl: "",
        description: "",
        friendCode: "",
      }
      : {}),
    boundIdentityPublicKeyHex: pubkey,
  });
  if (identityChanged) {
    void clearProfilesFaceChrome({ profileId: params.profileId });
  }
};
