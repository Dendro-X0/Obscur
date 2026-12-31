/**
 * U19 — presentational failed-send retry label helper.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ delivered invent · ≠ Tor Verified.
 */

export const FAILED_SEND_RETRY_LABEL = "Retry" as const;

export const formatFailedSendRetryLabel = (
  deliveryStatus: "accepted" | "failed" | "pending" | null | undefined,
): string => (deliveryStatus === "failed" ? FAILED_SEND_RETRY_LABEL : "");
