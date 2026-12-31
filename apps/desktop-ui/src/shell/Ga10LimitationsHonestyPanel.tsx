/**
 * GA10b — Settings lab honesty: GA bar limitations + packaged freshness rule.
 * GA10e — data-cold-run-claimable follows named stamp · ≠ gaClaimable · ≠ ENV ask.
 */

import { GA10_COLD_RUN_CLAIMABLE } from "../ga10-packaged-stranger-cold-run";
import {
  GA10_GA_BAR_ROWS,
  GA10B_STAMP,
  remasterGa10FreshnessHonesty,
} from "./ga10-limitations-freshness-honesty";

export type Ga10LimitationsHonestyPanelProps = Readonly<{
  packagedExeFresh?: boolean;
  packagedEvidenceReady?: boolean;
}>;

export function Ga10LimitationsHonestyPanel(
  props: Ga10LimitationsHonestyPanelProps,
) {
  const honesty = remasterGa10FreshnessHonesty({
    packagedExeFresh: props.packagedExeFresh,
    packagedEvidenceReady: props.packagedEvidenceReady,
    namedPassStamp: GA10_COLD_RUN_CLAIMABLE,
  });

  return (
    <aside
      className="ga10-limitations-honesty-panel"
      data-testid="ga10-limitations-honesty-panel"
      data-lab-soak-panel="true"
      data-ga10b-stamp={GA10B_STAMP}
      data-limitations-aligned="true"
      data-cold-run-claimable={honesty.coldRunClaimable ? "true" : "false"}
      data-stale-exe-pass-invent="false"
      data-block-reason={honesty.blockReason}
    >
      <h3 data-testid="ga10-limitations-honesty-title">
        Known limitations · GA bar
      </h3>
      <p className="muted" data-testid="ga10-limitations-stranger-honesty">
        {honesty.strangerHonesty}
      </p>
      <p className="muted" data-testid="ga10-freshness-rule">
        {honesty.freshnessRule}
      </p>
      <ul data-testid="ga10-ga-bar-rows">
        {GA10_GA_BAR_ROWS.map((row) => (
          <li key={row.band} data-ga-band={row.band}>
            <strong>{row.band}</strong>
            {" · "}
            {row.status}
          </li>
        ))}
      </ul>
      <p className="muted" data-testid="ga10-limitations-lab-honesty">
        {honesty.labHonesty}
      </p>
    </aside>
  );
}
