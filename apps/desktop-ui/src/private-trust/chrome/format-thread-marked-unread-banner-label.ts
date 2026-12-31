/**
 * U31 — presentational thread marked-unread banner label.
 * ≠ Soft L3 invent · ≠ unread sync Pass · ≠ Tor Verified · ≠ delivered invent.
 */

export const formatThreadMarkedUnreadBannerLabel = (
  markedUnread: boolean | null | undefined,
): string => {
  if (markedUnread !== true) {
    return "";
  }
  return "Marked unread on this device";
};
