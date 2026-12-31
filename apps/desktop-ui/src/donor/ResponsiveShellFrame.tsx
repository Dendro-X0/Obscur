/**
 * U2 / HFR4 / MF2 / PB8V1 — responsive messenger frame (beta.7 list↔thread donor).
 * Props only · MASTER four-width CSS · theme-token surfaces · ≠ Soft L3 invent · ≠ Search.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { MESSENGER_FIDELITY_WAVE2_STAMP } from "../messenger-fidelity-wave2";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { NarrowMessengerPane } from "../private-trust/chrome/narrow-messenger-pane";

export type ResponsiveShellFrameProps = Readonly<{
  narrowPane: NarrowMessengerPane;
  children: ReactNode;
  className?: string;
}>;

export function ResponsiveShellFrame(props: ResponsiveShellFrameProps) {
  return (
    <div
      className={cn(
        "responsive-shell-frame responsive-shell-frame--pb8v1 pt-layout",
        props.className,
      )}
      data-testid="pt-shell-layout"
      data-obscur-visual={`hfr4 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-messenger-visual={MESSENGER_FIDELITY_WAVE2_STAMP}
      data-narrow-pane={props.narrowPane}
      data-u2-donor="true"
    >
      {props.children}
    </div>
  );
}
