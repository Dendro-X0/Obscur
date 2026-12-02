/**
 * PD6 / HFR3 — Continuity empty stranger CTA.
 * Human export CTA · invent footer lab-soak · Continuity Pass not claimed retained in lab.
 */

import { Button } from "@dweb/ui-kit/button";

export type ContinuityEmptyStateProps = Readonly<{
  onFocusExport: () => void;
  exportAvailable: boolean;
}>;

export function ContinuityEmptyState(props: ContinuityEmptyStateProps) {
  return (
    <div
      className="continuity-empty-state"
      data-testid="continuity-empty"
      data-obscur-visual="hfr3"
    >
      <p className="muted" data-testid="continuity-empty-copy">
        No backup on this device yet — set a Continuity passphrase and export a sealed snapshot.
      </p>
      <Button
        type="button"
        size="sm"
        disabled={!props.exportAvailable}
        data-testid="continuity-empty-export-cta"
        onClick={props.onFocusExport}
      >
        Start with export
      </Button>
      <p
        className="muted"
        data-testid="continuity-empty-honesty"
        data-lab-soak-panel="true"
      >
        Continuity Pass not claimed · Soft L3 invent not claimed · ≠ Tor Verified.
      </p>
    </div>
  );
}
