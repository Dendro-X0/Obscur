/**
 * PD4 — deep-link remaster shell to Files door.
 * ≠ Soft L3 invent · ≠ AV invent · ≠ Tor Verified.
 */

export const REMASTER_OPEN_FILES_DOOR_EVENT =
  "obscur:remaster-open-files-door" as const;

export const dispatchRemasterOpenFilesDoor = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new CustomEvent(REMASTER_OPEN_FILES_DOOR_EVENT));
};
