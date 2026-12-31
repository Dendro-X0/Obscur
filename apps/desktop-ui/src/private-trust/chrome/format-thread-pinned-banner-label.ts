/**
 * U29 — presentational thread pinned banner label.
 * ≠ Soft L3 invent · ≠ pin sync Pass · ≠ Tor Verified.
 */

export const formatThreadPinnedBannerLabel = (
  pinned: boolean | null | undefined,
): string => {
  if (pinned !== true) {
    return "";
  }
  return "Pinned on this device";
};
