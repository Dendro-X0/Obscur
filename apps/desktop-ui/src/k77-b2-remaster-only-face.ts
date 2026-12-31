/**
 * K77 / #2153 — B2 remaster-only stranger face declaration (freeze B2 close).
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ live home Pass · ≠ backend complete · ≠ PWA delete.
 */

import {
  K71_D2_W1_FENCE_STATUS,
  K71_D2_W2_FENCE_STATUS,
  K71_D2_W3_FENCE_STATUS,
  K71_D2_W4_FENCE_STATUS,
  K71_D2_W5_FENCE_STATUS,
} from "./k71-d2-kill-classes";

/** Binding: stranger production face is remaster desktop-ui. */
export const K77_REMASTER_ONLY_STRANGER_FACE = true as const;

/** Freeze B2 closed via remaster-only + W1–W5 lab fence path. */
export const K77_FREEZE_B2_CLOSED = true as const;

export const K77_REMASTER_STRANGER_FACE_PATHS = [
  "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx",
  "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts",
  "apps/desktop-ui/src/messaging/dm-store-ports.ts",
  "apps/desktop-ui/src/auth/auth-store-ports.ts",
  "apps/desktop-ui/src/auth/session-store-ports.ts",
] as const;

/** All kill-class fence statuses must remain non-empty residual markers. */
export const K77_W_FENCE_STATUSES = {
  W1: K71_D2_W1_FENCE_STATUS,
  W2: K71_D2_W2_FENCE_STATUS,
  W3: K71_D2_W3_FENCE_STATUS,
  W4: K71_D2_W4_FENCE_STATUS,
  W5: K71_D2_W5_FENCE_STATUS,
} as const;

/** Next freeze row after B2. */
export const K77_NEXT_FREEZE_ROW_ID = "B3" as const;
