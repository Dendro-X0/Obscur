/**
 * U27 — presentational thread muted banner label.
 * ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified · ≠ push invent.
 */

export const formatThreadMutedBannerLabel = (
  muted: boolean | null | undefined,
): string => {
  if (muted !== true) {
    return "";
  }
  return "Notifications muted";
};
