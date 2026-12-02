/**
 * residual env tip — Settings Network honesty face.
 * Presence-only residual catalog · ≠ ask PASSWORD · ≠ invent Pass · ≠ print secrets.
 */

import {
  evaluateResidualEnvPresence,
  type ResidualEnvCatalog,
} from "../residual-env-product-path-tip";

export type ResidualEnvHonestyPanelProps = Readonly<{
  /** Optional lab/operator presence inject · booleans only · never secret strings. */
  catalog?: ResidualEnvCatalog;
}>;

const DEFAULT_CATALOG = evaluateResidualEnvPresence({
  matrixPasswordPresent: false,
  privateDcOperatorUrlPresent: false,
  matrixTokenPresent: true,
  matrixHsPresent: true,
});

export function ResidualEnvHonestyPanel(props: ResidualEnvHonestyPanelProps) {
  const catalog = props.catalog ?? DEFAULT_CATALOG;

  return (
    <aside
      className="residual-env-honesty-panel"
      data-testid="residual-env-honesty-panel"
      data-lab-soak-panel="true"
      data-obscur-visual="hfr1"
      data-residual-env-product-path="wired"
      data-residual-missing-count={String(catalog.missingCount)}
      data-ask-password="false"
      data-p4i-pass-claimable="false"
      data-dual-login-claimable="false"
    >
      <h3 data-testid="residual-env-title">Residual env</h3>
      <p className="muted" data-testid="residual-env-honesty">
        {catalog.honesty}
      </p>
      <div
        className="continuity-door-sub"
        data-testid="residual-env-product-path"
      >
        <p data-testid="residual-env-product-path-honesty">
          residual env tip · presence-only · OAuth park retained · do not ask PASSWORD ·
          ≠ invent P4i Pass · ≠ invent dual_login Pass · secrets never shown
        </p>
      </div>
      <ul data-testid="residual-env-rows">
        {catalog.rows.map((row) => (
          <li
            key={row.id}
            data-testid={`residual-env-row-${row.id}`}
            data-residual-status={row.status}
            data-residual-present={row.present ? "true" : "false"}
          >
            <strong data-testid={`residual-env-key-${row.id}`}>{row.id}</strong>
            {" · "}
            <span data-testid={`residual-env-status-${row.id}`}>{row.status}</span>
            {" · unblocks "}
            {row.unblocks}
            {" · "}
            <span className="muted">{row.law}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
