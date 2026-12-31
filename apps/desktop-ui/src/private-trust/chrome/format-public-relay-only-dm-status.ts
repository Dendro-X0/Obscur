/**
 * P1.4 — public-relay-only DM send/status honesty.
 * Dial unpaid / relay accept ≠ peer delivered · Soft invent false · Pass invent false.
 */

export type PublicRelayOnlyDmSendStatusParams = Readonly<{
  ok: boolean;
  deliveryStatus?: "accepted" | "failed" | "pending";
  protocolId: string;
  /** Trusted same-origin DM carrier present (vite-lab dual fanout). */
  hasDmCarrier: boolean;
  error?: string | null;
  reasonCode?: string | null;
}>;

const isDialUnpaidFailure = (error: string, reasonCode: string): boolean => {
  const blob = `${error} ${reasonCode}`.toLowerCase();
  return /nostr_publish_failed|nostr_relays_required|no relays configured|relay dial|unreachable|websocket|econn|timed?\s*out|0\/\d+\s*relays/.test(
    blob,
  );
};

/**
 * Composer/status line after DM send on remaster face.
 * Never invents delivered · public-relay-only path stays honest when dial unpaid.
 */
export const formatPublicRelayOnlyDmSendStatus = (
  params: PublicRelayOnlyDmSendStatusParams,
): string => {
  if (!params.ok) {
    const error = (params.error ?? "").trim();
    const reasonCode = (params.reasonCode ?? "").trim();
    if (
      params.protocolId === "nostr"
      && (isDialUnpaidFailure(error, reasonCode) || !error)
    ) {
      if (error && !isDialUnpaidFailure(error, reasonCode)) {
        return `${error} · ≠ delivered`;
      }
      return error
        ? `${error} · dial unpaid · ≠ delivered`
        : "Public relay dial unpaid · not sent · ≠ delivered";
    }
    return error || reasonCode || "Send refused";
  }

  if (params.deliveryStatus === "pending") {
    return "Saved on this device only · they will not see it until mutual Accept + carrier reach them";
  }

  if (params.deliveryStatus === "accepted") {
    if (params.protocolId === "nostr") {
      return params.hasDmCarrier
        ? "Accepted on public relay (≠ delivered) · peer sync when online"
        : "Accepted on public relay (≠ delivered) · peer relay sync unpaid until they catch up";
    }
    if (params.hasDmCarrier) {
      return "Accepted on carrier (≠ delivered) · peer sync when online";
    }
    return "Accepted by home (≠ delivered) · peer sync when online";
  }

  return "Sent · peer sync when online";
};
