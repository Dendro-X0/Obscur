/**
 * NFW3 — Native Faces Wave 3 (thread → Connection Profile · Settings blocklist CRM).
 * Protocol-agnostic · messages never invent contacts · ≠ invent Pass.
 */

export const NATIVE_FACES_WAVE3 = true as const;
export const NATIVE_FACES_WAVE3_PASS_INVENT = false as const;
export const NATIVE_FACES_WAVE3_INVENT_CONTACTS = false as const;
export const NATIVE_FACES_WAVE3_SOFT_L3_INVENT = false as const;
export const NATIVE_FACES_WAVE3_MAIN_SHELL_DUMP = false as const;
export const NATIVE_FACES_WAVE3_PROTOCOL_AGNOSTIC = true as const;

export const NATIVE_FACES_WAVE3_NAMED_ASK = "native faces Wave 3" as const;
export const NATIVE_FACES_WAVE3_PROOF_GATE = "verify:native-faces-wave3" as const;
export const NATIVE_FACES_WAVE3_OWNER =
  "apps/desktop-ui/src/settings/BlocklistCrmPanel.tsx" as const;
export const NATIVE_FACES_WAVE3_STAMP = "nfw3" as const;

export const NATIVE_FACES_WAVE3_SURFACES = [
  "thread-open-connection-profile",
  "settings-blocklist-crm--nfw3",
  "connection-profile-from-thread",
] as const;
