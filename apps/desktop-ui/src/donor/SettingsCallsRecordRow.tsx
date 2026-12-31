/**
 * SC3 / PB8V1 — presentational call history row.
 * Props only · ≠ Soft L3 invent · ≠ SFU Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsCallsRecordRowProps = Readonly<{
  peerLabel: string;
  status: string;
  durationLabel: string;
  className?: string;
}>;

export function SettingsCallsRecordRow(props: SettingsCallsRecordRowProps) {
  return (
    <li
      className={cn(
        "settings-call-records-row settings-call-records-row--pb8v1",
        "flex items-center gap-3 border-b border-border/40 px-1 py-2.5 last:border-b-0",
        props.className,
      )}
      data-testid="settings-call-records-row"
      data-obscur-visual={`sc3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <span className="settings-call-records-row-peer min-w-0 flex-1 truncate text-sm font-semibold">
        {props.peerLabel}
      </span>
      <span className="settings-call-records-row-status muted shrink-0 text-[11px] font-medium uppercase tracking-wide">
        {props.status}
      </span>
      <span className="settings-call-records-row-duration muted shrink-0 text-[11px] tabular-nums">
        {props.durationLabel}
      </span>
    </li>
  );
}
