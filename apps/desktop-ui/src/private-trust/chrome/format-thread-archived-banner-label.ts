/**
 * U30 — presentational thread archived banner label.
 * ≠ Soft L3 invent · ≠ archive sync Pass · ≠ Tor Verified.
 */

export const formatThreadArchivedBannerLabel = (
  archived: boolean | null | undefined,
): string => {
  if (archived !== true) {
    return "";
  }
  return "Archived on this device";
};
