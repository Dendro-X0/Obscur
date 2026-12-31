/**
 * CTP1 — chat thread parity (DM + Groups shared stranger thread grammar).
 * ≠ invent aesthetic · ≠ MainShell dump · ≠ @/app/features · ≠ Soft L3 invent.
 */

export const CHAT_THREAD_PARITY_CTP1 = true as const;
export const CHAT_THREAD_PARITY_CTP1_PASS_INVENT = false as const;
export const CHAT_THREAD_PARITY_CTP1_MAIN_SHELL_DUMP = false as const;
export const CHAT_THREAD_PARITY_CTP1_INVENT_AESTHETIC = false as const;
export const CHAT_THREAD_PARITY_CTP1_MULTIPARTY_SYNC_PASS = false as const;
export const CHAT_THREAD_PARITY_CTP1_SOFT_L3_INVENT = false as const;

export const CHAT_THREAD_PARITY_CTP1_NAMED_ASK = "chat-thread-parity-ctp1" as const;
export const CHAT_THREAD_PARITY_CTP1_PROOF_GATE = "verify:chat-thread-parity-ctp1" as const;
export const CHAT_THREAD_PARITY_CTP1_OWNER =
  "apps/desktop-ui/src/groups/GroupsDoor.tsx" as const;
export const CHAT_THREAD_PARITY_CTP1_STAMP = "ctp1" as const;

export const CHAT_THREAD_PARITY_CTP1_SURFACES = [
  "ThreadHeaderBar",
  "EmptyThreadView",
  "ComposerView",
  "groups-room-workspace--ctp1",
] as const;
