/**
 * PD3 / HFR24 / HFR34 / PB8V1 — Groups quiet room-count meta.
 * ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type GroupsSummaryStripProps = Readonly<{
  roomCount: number;
  showingCount?: number;
  filterActive?: boolean;
}>;

export function GroupsSummaryStrip(props: GroupsSummaryStripProps) {
  const showing = props.filterActive && typeof props.showingCount === "number"
    ? ` · showing ${props.showingCount}`
    : "";
  return (
    <aside
      className={cn(
        "groups-summary-strip groups-summary-strip--pb8v1",
        "rounded-2xl border border-border/50 bg-card/45 px-3 py-2 backdrop-blur-md",
      )}
      data-testid="groups-summary-strip"
      data-room-count={String(props.roomCount)}
      data-obscur-visual={`hfr34 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <p className="text-sm font-semibold" data-testid="groups-summary-strip-line">
        {props.roomCount} room{props.roomCount === 1 ? "" : "s"} on this device{showing}
      </p>
      <p className="muted text-xs" data-testid="groups-summary-strip-honesty">
        Private rooms you create stay on this device.
      </p>
      <p
        className="sr-only"
        data-testid="groups-summary-strip-invent"
        data-lab-soak-panel="true"
      >
        Soft L3 invent not claimed · multiparty sync Pass not claimed.
      </p>
    </aside>
  );
}
