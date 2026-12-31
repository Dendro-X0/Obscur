/**
 * R6l / R6l2 / R6l3 / R6l4 / R6l5 — Moat honesty + guided TB → Import ·
 * Rdsys clearnet + gateway meek_lite front · BridgeDB retired ·
 * ≠ Moat Pass · ≠ Tor Verified · ≠ Ready · moatClaimable true (L3 soak).
 */

/** Unlocked by hub-pt-moat-l3-soak Pass · still ≠ Moat Pass · ≠ Tor Verified. */
export const MOAT_CLAIMABLE = true as const;

export const MOAT_BRIDGES_PROJECT_URL = "https://bridges.torproject.org/" as const;

export type MoatGuideStep = Readonly<{
  id: string;
  title: string;
  detail: string;
}>;

/** Numbered path: get bridges in Tor Browser (Rdsys/settings), then Import here. */
export const MOAT_GUIDE_STEPS: ReadonlyArray<MoatGuideStep> = Object.freeze([
  {
    id: "open-tb",
    title: "Open Tor Browser",
    detail: "Use a device/network where Tor Browser can reach Tor Project bridge settings (often via meek).",
  },
  {
    id: "request",
    title: "Request a bridge",
    detail: (
      "In Tor Browser: Connection settings → bridges → Request a bridge from torproject.org "
      + "(Rdsys settings · BridgeDB retired). Or use bridges.torproject.org."
    ),
  },
  {
    id: "copy",
    title: "Copy bridge lines or prefs",
    detail: (
      "Copy the granted Bridge lines, or export prefs.js / torrc that contains "
      + "bridge_strings / Bridge lines."
    ),
  },
  {
    id: "import",
    title: "Import into Obscur",
    detail: (
      "Return here → Advanced → Import from Tor Browser (paste or choose file). "
      + "Lines land in the Imported bridge set. meek_lite uses shipped lyrebird when present."
    ),
  },
] as const);

/** Honesty for Request-a-bridge UI · never claims Moat Pass. */
export const describeMoatRequestHonesty = (): string => (
  "Request bridges · gateway meek_lite domain-front then clearnet Rdsys (user-initiated) · BridgeDB retired · "
  + "on failure use Import from Tor Browser · "
  + "moatClaimable true (L3 soak) · ≠ Moat Pass · ≠ Tor Verified"
);

export const describeMoatGuideHonesty = (): string => (
  "Moat guide · meek_lite / clearnet Rdsys or Tor Browser → Import from Tor Browser · "
  + "no CAPTCHA · no BridgeDB invent · moatClaimable true · ≠ Moat Pass · ≠ Tor Verified"
);

export const formatMoatGuideStepsPlaintext = (): string => (
  [
    "Obscur Moat guide (Tor Browser → Import)",
    ...MOAT_GUIDE_STEPS.map((step, index) => (
      `${index + 1}. ${step.title} — ${step.detail}`
    )),
    describeMoatGuideHonesty(),
  ].join("\n")
);
