/**
 * WS1 — post-composer / Save outcome copy (L-OUTCOME-AFTER-INVITE).
 * ≠ Soft L3 invent · ≠ delivery Pass · ≠ mutual Accept invent.
 */

export type InviteDeliveryStatus = "accepted" | "failed" | "local_only" | undefined;

/**
 * Status after Invitation composer send.
 * `accepted` = carrier published to peer device path (still waiting for their Accept).
 * `local_only` / undefined / failed = saved here only · not peer-visible yet.
 */
export function formatInviteOutcomeStatus(
  deliveryStatus: InviteDeliveryStatus,
  recipientLabel: string,
): string {
  const who = recipientLabel.trim() || "peer";
  if (deliveryStatus === "accepted") {
    return `Invitation sent · waiting for Accept · ${who}`;
  }
  if (deliveryStatus === "failed") {
    return `Saved on this device only · ${who} · their Requests did not get it`;
  }
  return `Saved on this device only · ${who} · waiting for Accept when they receive it`;
}

/** Status after Save-on-this-device (no invite wire). */
export function formatSaveOnlyOutcomeStatus(recipientLabel: string): string {
  const who = recipientLabel.trim() || "peer";
  return `Saved on this device only · ${who} · they will not see you until they Accept`;
}
