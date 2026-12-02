/**
 * U3 — composer dock (sticky / safe-area) around remaster ComposerView.
 * Presentational wrapper only · ≠ Soft L3 invent · ≠ Tor Verified.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";

export type ComposerDockProps = Readonly<{
  children: ReactNode;
  safeBottom?: boolean;
  className?: string;
}>;

export function ComposerDock(props: ComposerDockProps) {
  return (
    <div
      className={cn(
        "composer-dock",
        props.safeBottom ? "composer-dock-safe" : null,
        props.className,
      )}
      data-testid="composer-dock"
      data-obscur-visual="v3"
      data-safe-bottom={props.safeBottom ? "true" : "false"}
      data-u3-donor="true"
    >
      {props.children}
    </div>
  );
}
