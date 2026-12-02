/**
 * U2 / HFR4 — responsive messenger frame (PWA mobile DM list↔thread donor pattern).
 * Props only · MASTER four-width CSS · ≠ Soft L3 invent · ≠ Tor Verified.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import type { NarrowMessengerPane } from "../private-trust/chrome/narrow-messenger-pane";

export type ResponsiveShellFrameProps = Readonly<{
  narrowPane: NarrowMessengerPane;
  children: ReactNode;
  className?: string;
}>;

export function ResponsiveShellFrame(props: ResponsiveShellFrameProps) {
  return (
    <div
      className={cn("responsive-shell-frame", "pt-layout", props.className)}
      data-testid="pt-shell-layout"
      data-obscur-visual="hfr4"
      data-narrow-pane={props.narrowPane}
      data-u2-donor="true"
    >
      {props.children}
    </div>
  );
}
