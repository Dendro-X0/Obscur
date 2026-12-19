/**
 * U2 / SVD1 / PB8V1 — settings door responsive layout (nav + panel).
 * Presentational shell · section content stays SettingsDoor · ≠ Soft L3 invent · ≠ Search.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsDoorNarrowPane = "menu" | "panel" | "split";

export type SettingsDoorLayoutProps = Readonly<{
  nav: ReactNode;
  panel: ReactNode;
  /** CSS compact density (Settings residue). */
  compact?: boolean;
  /** Narrow master-detail pane · split on desktop. */
  narrowPane?: SettingsDoorNarrowPane;
  className?: string;
  /** Legacy children fallback — prefer nav/panel slots. */
  children?: ReactNode;
}>;

export function SettingsDoorLayout(props: SettingsDoorLayoutProps) {
  const narrowPane = props.narrowPane ?? "split";
  const useSlots = props.nav !== undefined || props.panel !== undefined;

  return (
    <div
      className={cn(
        "settings-door-layout settings-door-layout--pb8v1",
        props.compact ? "settings-door-layout-compact" : null,
        props.className,
      )}
      data-testid="settings-door-layout"
      data-obscur-visual={`v4 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-settings-visual="svd1"
      data-settings-svd3="svd3"
      data-compact={props.compact ? "true" : "false"}
      data-settings-pane={narrowPane}
      data-u2-donor="true"
    >
      {useSlots ? (
        <>
          <aside
            className="settings-door-layout-nav"
            data-testid="settings-door-layout-nav"
            hidden={narrowPane === "panel"}
          >
            {props.nav}
          </aside>
          <div
            className="settings-door-layout-panel settings-stage-panel"
            data-testid="settings-door-layout-panel"
            hidden={narrowPane === "menu"}
          >
            {props.panel}
          </div>
        </>
      ) : (
        props.children
      )}
    </div>
  );
}
