/**
 * PD5 — deep-link remaster shell to Trust door.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ Tor Verified.
 */

export const REMASTER_OPEN_TRUST_DOOR_EVENT =
  "obscur:remaster-open-trust-door" as const;

export const dispatchRemasterOpenTrustDoor = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new CustomEvent(REMASTER_OPEN_TRUST_DOOR_EVENT));
};
