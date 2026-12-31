/**
 * U22 — presentational composer relay / transport status label helper.
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ live mesh Pass · ≠ productionDhtPass.
 */

export type ComposerTransportStatusTone = "online" | "offline" | "unknown";

export type ComposerTransportStatusLabel = Readonly<{
  label: string;
  tone: ComposerTransportStatusTone;
}>;

export const formatComposerRelayStatusLabel = (params: Readonly<{
  configuredCount: number;
  /** null = live open unknown · ≠ invent mesh Pass */
  openCount: number | null;
}>): ComposerTransportStatusLabel => {
  const configured = Number.isFinite(params.configuredCount)
    ? Math.max(0, Math.floor(params.configuredCount))
    : 0;
  const open = params.openCount;

  if (open === null || !Number.isFinite(open)) {
    if (configured <= 0) {
      return { label: "No relays configured · dial unpaid", tone: "unknown" };
    }
    return {
      label: configured === 1
        ? "1 relay configured · dial unproven · ≠ delivered"
        : `${configured} relays configured · dial unproven · ≠ delivered`,
      tone: "unknown",
    };
  }

  const openSafe = Math.max(0, Math.floor(open));
  if (openSafe > 0) {
    return {
      label: configured > 0
        ? `Connected · ${openSafe}/${configured} relays`
        : `Connected · ${openSafe} relays open`,
      tone: "online",
    };
  }

  return {
    label: configured > 0
      ? `0/${configured} relays active · dial unpaid · ≠ delivered`
      : "0 relays active · dial unpaid · ≠ delivered",
    tone: "offline",
  };
};

