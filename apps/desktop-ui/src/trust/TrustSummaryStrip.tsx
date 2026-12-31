/**
 * PD5 / HFR3 / HFR33 / PB8V1 — Trust summary (edge count · local CRM honesty).
 * Compact count line · invent laundry lab-soak · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type TrustSummaryStripProps = Readonly<{
  edgeCount: number;
  showingCount?: number;
  filterActive?: boolean;
}>;

export function TrustSummaryStrip(props: TrustSummaryStripProps) {
  const showing = props.filterActive && typeof props.showingCount === "number"
    ? ` · showing ${props.showingCount}`
    : "";
  return (
    <aside
      className={cn(
        "trust-summary-strip trust-summary-strip--pb8v1",
        "rounded-2xl border border-border/50 bg-card/45 px-3 py-2 backdrop-blur-md",
      )}
      data-testid="trust-summary-strip"
      data-obscur-visual={`hfr3 hfr33 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-edge-count={String(props.edgeCount)}
    >
      <p className="text-sm font-semibold" data-testid="trust-summary-strip-line">
        {props.edgeCount} contact{props.edgeCount === 1 ? "" : "s"} on this device{showing}
      </p>
      <p className="muted text-xs" data-testid="trust-summary-strip-honesty">
        Invite, mute, and block stay on this device.
      </p>
    </aside>
  );
}
