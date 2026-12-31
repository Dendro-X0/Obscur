/**
 * PD6 — deep-link remaster shell to Continuity door.
 * ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ Tor Verified.
 */

export const REMASTER_OPEN_CONTINUITY_DOOR_EVENT =
  "obscur:remaster-open-continuity-door" as const;

export const dispatchRemasterOpenContinuityDoor = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new CustomEvent(REMASTER_OPEN_CONTINUITY_DOOR_EVENT));
};
