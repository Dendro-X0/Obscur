/**
 * PD1 — TitleBar / Auth → dedicated Advanced Profile Management door.
 * ≠ Settings Identity nest · ≠ multi-profile Pass invent · ≠ Soft L3 invent.
 */

export const REMASTER_OPEN_PROFILES_MANAGE_EVENT =
  "obscur:remaster-open-profiles-manage" as const;

export const dispatchRemasterOpenProfilesManage = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new CustomEvent(REMASTER_OPEN_PROFILES_MANAGE_EVENT));
};
