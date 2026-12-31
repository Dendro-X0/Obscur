/**
 * KP1 / PHASE-KERNEL-PLANE — auth-session multi-plane ownership thin-wrap markers.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ residual-zero · ≠ Continuity invent.
 */

export const KP1_AUTH_SESSION_MULTI_PLANE_TIP = true as const;

export const KP1_ACTIVE_SESSION_LEASE_POLICY_KERNEL_OWNED = true as const;
export const KP1_KEYCHAIN_ENVELOPE_KERNEL_OWNED = true as const;
export const KP1_AUTH_SESSION_PLANE_CATALOG = true as const;

/** FS leases.json + OS keychain get/set remain shell. */
export const KP1_FS_AND_OS_KEYCHAIN_STAY_SHELL = true as const;

export const KP1_ACTIVE_LEASE_POLICY_PATH =
  "packages/libobscur/src/auth/active_session_lease_policy.rs" as const;
export const KP1_KEYCHAIN_ENVELOPE_PATH =
  "packages/libobscur/src/auth/keychain_envelope.rs" as const;
export const KP1_IPC_NOTE_MARKER = "KERNEL_AUTH_SESSION_PLANE_NOTE" as const;

/** Next within PHASE-KERNEL-PLANE — named ask / KP2 when product-blocked. */
export const KP1_NEXT_CUT_ID = "KP2" as const;
