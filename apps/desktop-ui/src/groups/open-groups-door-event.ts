/**
 * PD3 — deep-link remaster shell to Groups door.
 * ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ Tor Verified.
 */

export const REMASTER_OPEN_GROUPS_DOOR_EVENT =
  "obscur:remaster-open-groups-door" as const;

export const dispatchRemasterOpenGroupsDoor = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new CustomEvent(REMASTER_OPEN_GROUPS_DOOR_EVENT));
};
