/**
 * Soft L3 Fixed (M3a) — remaster Fixed L1 stamp + soak path registry.
 * ≠ invent Soft L3 Fixed Pass · ≠ Soft L3 contact Pass · ≠ Continuity · ≠ Tor · ≠ MainShell · ≠ B4 Pass.
 */

export const SL3F_VISUAL_STAMP = "sl3f" as const;

/** Sticky CRM soak — criteria 1 (R4 / S2e). */
export const SL3F_STICKY_SOAK_PATH =
  "apps/desktop-ui/src/trust/r4-soft-l3-crm-sticky.soak.test.ts" as const;

/** Peer demote soak — criteria 2–3 (R9a / S2e). */
export const SL3F_PEER_DEMOTE_SOAK_PATH =
  "apps/desktop-ui/src/trust/r9a-soft-l3-peer-demote.soak.test.ts" as const;

/** Local dual-profile L2 — LocalPass ≠ mesh L2 (F2 honesty). */
export const SL3F_LOCAL_L2_SOAK_PATH =
  "apps/desktop-ui/src/trust/soft-l3-dual-device-l2-local.test.ts" as const;

/** Mesh L2 gates + Fixed vs contact refuse (F2 / F3). */
export const SL3F_MESH_GATES_SOAK_PATH =
  "apps/desktop-ui/src/trust/soft-l3-dual-device-l2.test.ts" as const;

/** B4 Soft L3 schedule LabReadiness · G4 mesh dual-device false (F4). */
export const SL3F_B4_SCHEDULE_SOAK_PATH =
  "apps/desktop-ui/src/trust/b4-mesh-soft-l3-schedule-l2-soak.test.ts" as const;
