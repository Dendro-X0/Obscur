/**
 * R6d1 — Tor badge honesty (remaster).
 * Preference OFF restores clearnet story · lab must not fake Ready · ≠ Tor Verified.
 */

export type TorPreference = "off" | "on";

export type TorRuntimePhase =
  | "stopped"
  | "unavailable"
  | "starting"
  | "ready"
  | "error";

export type TorHonestyBadge =
  | "off"
  | "unavailable"
  | "not_ready"
  | "ready"
  | "error";

export type TorHonestySnapshot = Readonly<{
  preference: TorPreference;
  phase: TorRuntimePhase;
  badge: TorHonestyBadge;
  label: string;
  detail: string;
  /** Never true for marketing Tor Verified. */
  torVerifiedClaimed: false;
}>;

export const resolveTorHonestyBadge = (params: Readonly<{
  preference: TorPreference;
  phase: TorRuntimePhase;
}>): TorHonestyBadge => {
  if (params.preference === "off") {
    return "off";
  }
  switch (params.phase) {
    case "ready":
      return "ready";
    case "starting":
      return "not_ready";
    case "error":
      return "error";
    case "unavailable":
    case "stopped":
    default:
      return "unavailable";
  }
};

export const describeTorHonesty = (params: Readonly<{
  preference: TorPreference;
  phase: TorRuntimePhase;
}>): TorHonestySnapshot => {
  const badge = resolveTorHonestyBadge(params);
  const labels: Record<TorHonestyBadge, string> = {
    off: "Tor off",
    unavailable: "Tor unavailable",
    not_ready: "Tor not ready",
    ready: "Tor ready",
    error: "Tor error",
  };
  const details: Record<TorHonestyBadge, string> = {
    off: "Clearnet default · Tor opt-in off · ≠ Tor Verified",
    unavailable: "Preference on · gateway/runtime not available in this shell · ≠ Tor Verified",
    not_ready: "Preference on · bootstrapping · ≠ Tor Verified",
    ready: "Preference on · gateway reports ready · still ≠ Tor Verified soak",
    error: "Preference on · gateway error · ≠ Tor Verified",
  };
  return {
    preference: params.preference,
    phase: params.phase,
    badge,
    label: labels[badge],
    detail: details[badge],
    torVerifiedClaimed: false,
  };
};
