/**
 * AS4b — Plane A account-state conflict policy (design classifier).
 * Policy claimable false · dual-device/remote sync Pass named separately (AS4/DCS3) · ≠ Continuity live-delta invent.
 */

export const AS4B_CONFLICT_POLICY = true as const;
export const AS4B_CONFLICT_POLICY_STAMP = "as4b-conflict" as const;
export const AS4B_CONFLICT_POLICY_ID = "lww-crm-union" as const;
export const AS4B_CONFLICT_POLICY_CLAIMABLE = false as const;
export const AS4B_CONFLICT_POLICY_PROOF_GATE =
  "verify:as4b-account-spine-conflict-policy" as const;
export const AS4B_CONFLICT_POLICY_OWNER =
  "apps/desktop-ui/src/account-sync/as4b-conflict-policy.ts" as const;

export const AS4B_CONFLICT_FIELD_RULES = [
  "durable_identity_public_face_lww",
  "crm_trust_edges_union_lww_tombstone",
  "settings_face_residue_lww_per_key",
  "continuity_inventory_hashes_set_union",
  "linked_device_registry_lww_per_device_local_until_l2",
] as const;

export const AS4B_CONFLICT_PLANE_B_EXCLUSIONS = [
  "obscur_nostr_dm_timeline",
  "matrix_room_history",
  "private_dc_session_wire",
  "soft_l3_session_state",
  "tor_path_sessions",
  "chat_auto_invent_contacts",
] as const;

export const AS4B_CONFLICT_NOT_PASS = [
  "conflict_policy_pass_claim",
  "continuity_live_delta_pass_claim",
  "ga_claimable_invent",
  "soft_l3_invent",
  "dht_production_invent",
] as const;

export type As4bConflictPolicyReadiness = Readonly<{
  policyLanded: true;
  policyId: typeof AS4B_CONFLICT_POLICY_ID;
  claimable: false;
  dualDevicePassUnpaid: false;
  remoteSyncPassInvent: false;
  continuityLiveDeltaPassInvent: false;
  honesty: string;
}>;

export const evaluateAs4bConflictPolicyReadiness = (): As4bConflictPolicyReadiness => ({
  policyLanded: true,
  policyId: AS4B_CONFLICT_POLICY_ID,
  claimable: false,
  dualDevicePassUnpaid: false,
  remoteSyncPassInvent: false,
  continuityLiveDeltaPassInvent: false,
  honesty:
    `AS4b conflict · ${AS4B_CONFLICT_POLICY_ID} · policy claimable false · remote sync Pass named (AS4/DCS3) · Continuity live-delta invent false`,
});
