/**
 * K78 / #2154 — B3 live home named-ask charter (design pin).
 * K90 / #2170 — Pass flipped from k89 native_unlocked operator soak artifact.
 * ≠ Tor Verified · ≠ Soft L3 invent without artifact.
 */

/** Charter document for freeze B3 named ask (this tip). */
export const K78_B3_LIVE_HOME_NAMED_ASK_CHARTER_LANDED = true as const;

/**
 * Live home Pass claimable after K90 operator artifact
 * (`docs/handoffs/b3-l3-native-pass.json` · classification Pass · native_unlocked).
 */
export const K78_LIVE_HOME_PASS_CLAIMABLE = true as const;

/** Freeze B3 Pass Landed (K90) · evidence k89 native soak. */
export const K78_FREEZE_B3_PASS_LANDED = true as const;

export const K78_B3_EXIT_GATES = [
  "G1_send",
  "G2_persist_inbound",
  "G3_home_list",
  "G4_native_unlock",
  "G5_soak_artifact",
] as const;

/** Remaster owners that must evidence G1–G3 (not PWA lab residual). */
export const K78_B3_REMASTER_EVIDENCE_PATHS = [
  "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx",
  "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts",
  "apps/desktop-ui/src/private-trust/receive-inbound-envelopes.ts",
  "apps/desktop-ui/src/private-trust/merge-private-trust-home-list.ts",
  "apps/desktop-ui/src/messaging/dm-store-ports.ts",
] as const;

/** Next freeze row after B3 charter (Pass still open). */
export const K78_NEXT_FREEZE_ROW_ID = "B4" as const;
