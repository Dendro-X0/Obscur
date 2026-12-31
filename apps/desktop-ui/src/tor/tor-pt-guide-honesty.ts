/**
 * R6m / R6m2 / R6m3 — Pluggable transport guided honesty + install panel.
 * Build-time Expert Bundle extract (setup-tor → PluggableTransports) ·
 * ptBundleClaimable true after L3 soak · no silent runtime download ·
 * ≠ Tor Verified · ≠ PT install Pass.
 */

/** Unlocked by hub-pt-moat-l3-soak Pass · still ≠ PT install Pass · ≠ Tor Verified. */
export const PT_BUNDLE_CLAIMABLE = true as const;

export type PtGuideStep = Readonly<{
  id: string;
  title: string;
  detail: string;
}>;

/** Numbered path: ship layout via setup-tor, or Tor Browser / env, then restart Tor. */
export const PT_GUIDE_STEPS: ReadonlyArray<PtGuideStep> = Object.freeze([
  {
    id: "install-tb",
    title: "Use shipped PluggableTransports or Tor Browser",
    detail: (
      "Operator/CI setup-tor extracts Expert Bundle lyrebird into "
      + "apps/desktop/src-tauri/PluggableTransports (build-time only). "
      + "Or install Tor Browser and reuse its PluggableTransports."
    ),
  },
  {
    id: "locate-pt",
    title: "Locate PluggableTransports",
    detail: (
      "Shipped path: src-tauri/PluggableTransports (lyrebird). "
      + "Tor Browser path: Browser/TorBrowser/Tor/PluggableTransports "
      + "(lyrebird / obfs4proxy · snowflake-client)."
    ),
  },
  {
    id: "acquire-pick",
    title: "Choose lyrebird / PT (user pick)",
    detail: (
      "In the PT guide, Choose lyrebird / PT — pick the binary or PluggableTransports folder. "
      + "Gateway stores the override (no silent download · no auto-scan invent)."
    ),
  },
  {
    id: "env-or-discover",
    title: "Let the gateway discover PT, or set env",
    detail: (
      "Gateway searches exe/resources/tor PluggableTransports and the ship layout. "
      + "Or set OBSCUR_OBFS4_BIN and/or OBSCUR_SNOWFLAKE_BIN (lyrebird covers snowflake)."
    ),
  },
  {
    id: "restart",
    title: "Restart Tor in Obscur",
    detail: (
      "Enable Tor preference · apply bridges · Refresh Tor status. "
      + "Restart applies ClientTransportPlugin · ≠ PT install Pass."
    ),
  },
] as const);

/** Honesty for How-to-get-PT UI · ship layout supported · claimable false · no silent download. */
export const describePluggableTransportGuideHonesty = (): string => (
  "Pluggable transports · setup-tor ships lyrebird under PluggableTransports (build-time) "
  + "or user-pick lyrebird / Tor Browser / OBSCUR_OBFS4_BIN / OBSCUR_SNOWFLAKE_BIN · restart Tor to apply · "
  + "no silent runtime download · ptBundleClaimable true (L3 soak) · ≠ PT install Pass · ≠ Tor Verified"
);

export const describePtGuidePanelHonesty = (): string => (
  "PT guide · Expert Bundle ship layout · user pick · Tor Browser / env · "
  + "no silent download · ptBundleClaimable true · ≠ Tor Verified · ≠ PT install Pass"
);

export const formatPtGuideStepsPlaintext = (): string => (
  [
    "Obscur PT guide (ship layout · Tor Browser PluggableTransports)",
    ...PT_GUIDE_STEPS.map((step, index) => (
      `${index + 1}. ${step.title} — ${step.detail}`
    )),
    describePtGuidePanelHonesty(),
  ].join("\n")
);
