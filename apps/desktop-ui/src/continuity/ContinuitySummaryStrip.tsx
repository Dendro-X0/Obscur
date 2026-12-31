/**
 * PD6 / RF3 / HFR3 / PB8V1 — Continuity stranger summary.
 * Human summary · invent laundry lab-soak · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { ContinuityRestoreHonesty } from "./continuity-tiers";

export type ContinuitySummaryStripProps = Readonly<{
  honesty: ContinuityRestoreHonesty;
  linkedDeviceCount: number;
  presentTierCount: number;
}>;

export function ContinuitySummaryStrip(props: ContinuitySummaryStripProps) {
  return (
    <aside
      className={cn(
        "continuity-summary-strip continuity-summary-strip--pb8v1",
        "rounded-2xl border border-border/50 bg-card/45 px-3 py-2 backdrop-blur-md",
      )}
      data-testid="continuity-summary-strip"
      data-obscur-visual={`hfr3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-honesty={props.honesty}
      data-linked-count={String(props.linkedDeviceCount)}
    >
      <p className="text-sm font-semibold" data-testid="continuity-summary-strip-line">
        Status {props.honesty}
        {" · "}
        {props.presentTierCount} method{props.presentTierCount === 1 ? "" : "s"} ready
        {" · "}
        {props.linkedDeviceCount} linked device{props.linkedDeviceCount === 1 ? "" : "s"}
      </p>
      <p
        className="muted text-xs"
        data-testid="continuity-summary-strip-honesty"
        data-lab-soak-panel="true"
      >
        You hold the sealed snapshot · export/import · pairing · peer grants · live delta / remote sync not offered · free public DC not offered · optional crowdfunded E2EE replica later · Continuity Pass not claimed · Soft L3 invent not claimed.
      </p>
    </aside>
  );
}
