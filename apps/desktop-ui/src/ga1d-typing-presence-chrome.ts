/**
 * GA1d — typing/presence product chrome densify (local-only honesty).
 * ≠ typing sync Pass · ≠ presence sync Pass · Soft L3 remount PAUSED · gaClaimable false.
 */

import type { LastSeenLabel } from "./private-trust/chrome/format-last-seen-label";

export const GA1D = true as const;
export const GA1D_PASS_INVENT = false as const;
export const GA1D_TYPING_SYNC_PASS = false as const;
export const GA1D_PRESENCE_SYNC_PASS = false as const;
export const GA1D_MAIN_SHELL_DUMP = false as const;
export const GA1D_GA_CLAIMABLE = false as const;

export const GA1D_NAMED_ASK = "GA1d typing presence chrome" as const;
export const GA1D_PROOF_GATE = "verify:ga1d" as const;
export const GA1D_OWNER =
  "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx" as const;
export const GA1D_STAMP = "ga1d" as const;

export const GA1D_SURFACES = [
  "messenger.typing",
  "messenger.presence",
  "typing-indicator-surface",
  "presence-label-surface",
] as const;

export const presentTypingIndicatorLabel = (
  peerLabel: string | null | undefined,
  t: (key: string) => string,
): string => {
  const name = peerLabel?.trim() || "";
  if (!name) {
    return "";
  }
  return t("messenger.typing.peer").replaceAll("{name}", name);
};

export const presentLastSeenLabel = (
  row: LastSeenLabel,
  t: (key: string) => string,
): string => {
  switch (row.kind) {
    case "empty":
      return "";
    case "just_now":
      return t("messenger.presence.justNow");
    case "online":
      return t("messenger.presence.online");
    case "seen_s":
      return t("messenger.presence.seen.s").replaceAll("{n}", String(row.n ?? 0));
    case "seen_m":
      return t("messenger.presence.seen.m").replaceAll("{n}", String(row.n ?? 0));
    case "seen_h":
      return t("messenger.presence.seen.h").replaceAll("{n}", String(row.n ?? 0));
    case "seen_d":
      return t("messenger.presence.seen.d").replaceAll("{n}", String(row.n ?? 0));
    case "offline":
      return t("messenger.presence.offline");
    default:
      return row.label;
  }
};
