/**
 * K79 / #2155 — B4 mesh / Soft L3 schedule named-ask charter (design pin).
 * K88 / #2168 — Pass flipped from k87 operator soak artifact (mesh_dual_device).
 * ≠ Tor Verified · ≠ backend complete · ≠ B3 Pass invent.
 */

/** Charter document for freeze B4 named ask (this tip). */
export const K79_B4_MESH_SOFT_L3_NAMED_ASK_CHARTER_LANDED = true as const;

/**
 * Soft L3 / mesh schedule Pass claimable after K88 operator artifact
 * (`docs/handoffs/k87-operator-pass-soak-latest.json` · b4Pass=true).
 */
export const K79_SOFT_L3_PASS_CLAIMABLE = true as const;
export const K79_MESH_SCHEDULE_PASS_CLAIMABLE = true as const;

/** Freeze B4 Pass Landed (K88) · evidence k87 operator soak. */
export const K79_FREEZE_B4_PASS_LANDED = true as const;

export const K79_B4_EXIT_GATES = [
  "G1_scope_freeze",
  "G2_kernel_callable",
  "G3_soft_l3_schedule_face",
  "G4_dual_device_mesh_l2",
  "G5_soak_artifact",
] as const;

/** Remaster / kernel owners that must evidence B4 (not PWA lab residual alone). */
export const K79_B4_REMASTER_EVIDENCE_PATHS = [
  "apps/desktop/src-tauri/src/mesh/registry.rs",
  "packages/obscur-conduit-mesh/src/classify-mesh-readiness.ts",
  "apps/desktop-ui/src/trust/soft-l3-dual-device-l2.ts",
  "apps/desktop-ui/src/trust/soft-l3-fixed-readiness.ts",
  "apps/desktop-ui/src/trust/soft-l3-dual-device-l2-local.ts",
] as const;

/** PWA residual — lab / historical gate only (≠ stranger production owner). */
export const K79_B4_PWA_LAB_RESIDUAL_PATHS = [
  "apps/pwa/app/features/transport-kernel/mesh-scheduler-failover-gate.ts",
] as const;

/**
 * After B3+B4 charters: tip surface = remaining named Pass asks.
 * ≠ invent Pass · ≠ backend complete.
 */
export const K79_NEXT_FREEZE_ROW_ID = "NAMED-ASK-PASS" as const;
