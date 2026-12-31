/**
 * U52 — presentational delivery-failed cue label.
 * ≠ Soft L3 invent · ≠ delivered invent · ≠ Tor Verified.
 */

export const formatDeliveryFailedCueLabel = (
  deliveryStatus: "accepted" | "failed" | "pending" | null | undefined,
): string => {
  if (deliveryStatus !== "failed") {
    return "";
  }
  return "Send failed";
};
