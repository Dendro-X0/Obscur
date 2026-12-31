/**
 * HFR19 — Groups room list + create dialog (P4).
 * ≠ Soft L3 / multiparty sync Pass invent · ≠ legacy shell dump.
 */

export const HUMAN_FIRST_HFR19 = true as const;
export const HUMAN_FIRST_HFR19_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR19_MAIN_SHELL_DUMP = false as const;
export const HUMAN_FIRST_HFR19_MULTIPARTY_SYNC_PASS_INVENT = false as const;

export const HUMAN_FIRST_HFR19_NAMED_ASK = "human-first-remaster HFR19" as const;
export const HUMAN_FIRST_HFR19_PROOF_GATE = "verify:human-first-remaster-hfr19" as const;
export const HUMAN_FIRST_HFR19_OWNER =
  "apps/desktop-ui/src/groups/GroupRoomRow.tsx" as const;
export const HUMAN_FIRST_HFR19_STAMP = "hfr19" as const;

export const HUMAN_FIRST_HFR19_SCOPES = [
  { id: "rooms", label: "Rooms" },
  { id: "unread", label: "Unread" },
  { id: "pinned", label: "Pinned" },
  { id: "archived", label: "Archived" },
] as const;

export type GroupsScopeId = (typeof HUMAN_FIRST_HFR19_SCOPES)[number]["id"];

export const HUMAN_FIRST_HFR19_CREATE_CTA = "New room" as const;
