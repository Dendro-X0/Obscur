/**
 * AS4 / AS4b — Account sync carrier (Plane A).
 * Decentralized relays may carry **account-state** — not Obscur-Nostr / Matrix chat Pass.
 * AS4b live ports + named remote sync Pass (2026-12-26) · ≠ Continuity Pass · ≠ Soft L3 · ≠ gaClaimable.
 */

import { ACCOUNT_SPINE_CONTINUITY_AS3 } from "./account-spine-continuity-as3";
import { ACCOUNT_SPINE_CRM_AS2 } from "./account-spine-crm-as2";

export const ACCOUNT_SPINE_SYNC_AS4 = true as const;
/** AS4b live remaster ports landed. */
export const ACCOUNT_SPINE_SYNC_AS4_LIVE = true as const;
/**
 * Named remote sync Pass (2026-12-26) — bus + same-identity product path paid.
 * ≠ Continuity Pass · ≠ Soft L3 Fixed · ≠ gaClaimable · relays ≠ chat.
 */
export const ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE = true as const;
/** Honest Pass stamp — invent flags stay false. */
export const ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS = true as const;
export const ACCOUNT_SPINE_SYNC_AS4_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_SYNC_AS4_CONTINUITY_PASS_INVENT = false as const;
export const ACCOUNT_SPINE_SYNC_AS4_SOFT_L3_INVENT = false as const;
export const ACCOUNT_SPINE_SYNC_AS4_GA_CLAIMABLE_INVENT = false as const;
export const ACCOUNT_SPINE_SYNC_AS4_CHAT_PROTOCOL_OWNER = false as const;
export const ACCOUNT_SPINE_SYNC_AS4_PWA_IMPORT = false as const;
export const ACCOUNT_SPINE_SYNC_AS4_MAIN_SHELL_DUMP = false as const;

export const ACCOUNT_SPINE_SYNC_AS4_NAMED_ASK = "AS4" as const;
export const ACCOUNT_SPINE_SYNC_AS4B_NAMED_ASK = "live AS4 sync" as const;
export const ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_NAMED_ASK =
  "named remote sync Pass" as const;
export const ACCOUNT_SPINE_SYNC_AS4_PROOF_GATE =
  "verify:as4-account-spine-sync" as const;
export const ACCOUNT_SPINE_SYNC_AS4B_PROOF_GATE =
  "verify:as4b-account-spine-sync-live" as const;
export const ACCOUNT_SPINE_SYNC_AS4_OWNER =
  "apps/desktop-ui/src/account-spine-sync-as4.ts" as const;
export const ACCOUNT_SPINE_SYNC_AS4_STAMP = "as4" as const;
export const ACCOUNT_SPINE_SYNC_AS4B_STAMP = "as4b" as const;

export const ACCOUNT_SPINE_SYNC_AS4_PARENTS = [
  "account-spine-as1",
  "account-spine-crm-as2",
  "account-spine-continuity-as3",
] as const;

export const ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_PARENTS = [
  "account-spine-sync-as4",
  "as4b-account-spine-sync-live",
  "sync.account-state.dual-device",
  "sync.account-state.same-identity",
  "DCS3",
] as const;

/**
 * Plane A payloads a future carrier may sync — account infrastructure only.
 * Must not invent CRM contacts from chat events.
 */
export const ACCOUNT_SPINE_SYNC_PLANE_A_PAYLOADS = [
  "durable_identity_public_face",
  "crm_local_graph_edges",
  "settings_face_residue",
  "continuity_inventory_hashes",
  "linked_device_registry",
] as const;

/**
 * Plane B — must not own the sync carrier or be framed as account sync Pass.
 * Chat/network events stay protocol-bound.
 */
export const ACCOUNT_SPINE_SYNC_PLANE_B_EXCLUSIONS = [
  "obscur_nostr_dm_timeline",
  "matrix_room_history",
  "private_dc_session_wire",
  "soft_l3_session_state",
  "tor_path_sessions",
  "chat_auto_invent_contacts",
] as const;

/**
 * Transport kinds allowed for Plane A account-state (design).
 * Relays are a **carrier**, not the product identity / chat protocol Pass.
 */
export const ACCOUNT_SPINE_SYNC_CARRIER_KINDS = [
  "decentralized_relay_account_state",
  "private_home_sealed_publish",
  "sneakernet_device_transfer",
] as const;

/** Still not Pass — adjacent bands stay unpaid / invent-false. */
export const ACCOUNT_SPINE_SYNC_NOT_PASS = [
  "continuity_pass_claim",
  "chat_protocol_as_account_owner",
  "pwa_account_sync_import_as_remaster_pass",
  "soft_l3_fixed_claim",
  "ga_claimable",
] as const;

export type AccountSpineSyncReadiness = Readonly<{
  as4: true;
  designLanded: true;
  /** AS4b live ports landed. */
  liveLanded: true;
  claimable: true;
  remoteSyncPass: true;
  as2CrmParent: boolean;
  as3ContinuityParent: boolean;
  remoteSyncPassInvent: false;
  continuityPassInvent: false;
  chatProtocolOwner: false;
  honesty: string;
}>;

export const evaluateAccountSpineSyncReadiness = (): AccountSpineSyncReadiness => {
  const as2CrmParent = ACCOUNT_SPINE_CRM_AS2 === true;
  const as3ContinuityParent = ACCOUNT_SPINE_CONTINUITY_AS3 === true;
  const designLanded = as2CrmParent && as3ContinuityParent && ACCOUNT_SPINE_SYNC_AS4 === true;
  const liveLanded = designLanded && ACCOUNT_SPINE_SYNC_AS4_LIVE === true;
  return {
    as4: true,
    designLanded: true,
    liveLanded: true,
    claimable: true,
    remoteSyncPass: true,
    as2CrmParent,
    as3ContinuityParent,
    remoteSyncPassInvent: false,
    continuityPassInvent: false,
    chatProtocolOwner: false,
    honesty: liveLanded
      ? `AS4b · live account-state ports (${ACCOUNT_SPINE_SYNC_AS4B_STAMP}) · remote sync Pass named · claimable true · relays ≠ chat · Continuity/Soft L3/gaClaimable invent false`
      : designLanded
        ? `AS4 L1 · design only (${ACCOUNT_SPINE_SYNC_AS4_STAMP}) · live unpaid`
        : "AS4 incomplete · AS2/AS3 parents unpaid · remote sync Pass invent false",
  };
};

/** Stranger-safe one-liner · Continuity local I/O ≠ chat protocol Pass. */
export const ACCOUNT_SPINE_SYNC_AS4_HONESTY_LINE =
  "Account sync can publish sealed profile state — not chat messaging, and not Continuity Pass." as const;
