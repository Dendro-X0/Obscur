/**
 * PD5 / HFR3 — Trust empty / filter-empty stranger CTA.
 * Human copy · invent footer lab-soak · ≠ Soft L3 invent theater.
 */

import { Button } from "@dweb/ui-kit/button";

export type TrustEmptyStateProps = Readonly<{
  filterActive: boolean;
  onFocusAddPeer: () => void;
  addPeerAvailable: boolean;
}>;

export function TrustEmptyState(props: TrustEmptyStateProps) {
  if (props.filterActive) {
    return (
      <p className="muted" data-testid="trust-edges-filter-empty">
        No contacts match this filter.
      </p>
    );
  }

  return (
    <div className="trust-empty-state" data-testid="trust-edges-empty" data-obscur-visual="hfr3">
      <p className="muted" data-testid="trust-empty-copy">
        No contacts yet — invite someone by their public key.
      </p>
      <Button
        type="button"
        size="sm"
        disabled={!props.addPeerAvailable}
        data-testid="trust-empty-add-cta"
        onClick={props.onFocusAddPeer}
      >
        Add a peer
      </Button>
      <p
        className="muted"
        data-testid="trust-empty-honesty"
        data-lab-soak-panel="true"
      >
        Soft L3 invent not claimed · Continuity invent not claimed · ≠ Tor Verified.
      </p>
    </div>
  );
}
