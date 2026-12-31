/**
 * HFR23 / PB8V1 — Settings panel action dock (primary right on desktop).
 * ≠ MainShell dump · ≠ Continuity Pass invent · ≠ Search rewrite.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR23_STAMP } from "../human-first-remaster-hfr23";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsActionDockProps = Readonly<{
  children: ReactNode;
  testId?: string;
}>;

export function SettingsActionDock(props: SettingsActionDockProps) {
  return (
    <div
      className={cn(
        "settings-action-dock settings-action-dock--pb8v1",
        "flex flex-wrap items-center justify-end gap-2",
      )}
      data-testid={props.testId ?? "settings-action-dock"}
      data-obscur-visual={`${HUMAN_FIRST_HFR23_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {props.children}
    </div>
  );
}
