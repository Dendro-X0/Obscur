/**
 * U3 / PB8V1 — composer dock (sticky / safe-area) around remaster ComposerView.
 * Presentational wrapper only · ≠ Soft L3 invent · ≠ Tor Verified · ≠ Search rewrite.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ComposerDockProps = Readonly<{
  children: ReactNode;
  safeBottom?: boolean;
  className?: string;
}>;

export function ComposerDock(props: ComposerDockProps) {
  return (
    <div
      className={cn(
        "composer-dock composer-dock--pb8v1",
        props.safeBottom ? "composer-dock-safe" : null,
        props.className,
      )}
      data-testid="composer-dock"
      data-obscur-visual={`v3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-messenger-visual="mf2"
      data-safe-bottom={props.safeBottom ? "true" : "false"}
      data-u3-donor="true"
    >
      {props.children}
    </div>
  );
}
