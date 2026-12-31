/**
 * SC3 / PB8V1 — Settings Calls preference card (ring + dial).
 * Presentational slots · ≠ SFU Pass invent · ≠ MainShell dump · ≠ Search rewrite.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsCallsPreferenceCardProps = Readonly<{
  ringSlot: ReactNode;
  dialSlot: ReactNode;
  className?: string;
}>;

export function SettingsCallsPreferenceCard(props: SettingsCallsPreferenceCardProps) {
  return (
    <div
      className={cn(
        "settings-calls-preference-card settings-calls-preference-card--pb8v1",
        "grid gap-3 rounded-[20px] border border-border/60 bg-card/55 p-4 backdrop-blur-xl sm:grid-cols-2",
        props.className,
      )}
      data-testid="settings-calls-preference-card"
      data-obscur-visual={`sc3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <div className="settings-calls-preference-ring" data-testid="settings-calls-preference-ring">
        {props.ringSlot}
      </div>
      <div className="settings-calls-preference-dial" data-testid="settings-calls-preference-dial">
        {props.dialSlot}
      </div>
    </div>
  );
}
