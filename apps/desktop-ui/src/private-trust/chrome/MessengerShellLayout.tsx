import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../../pre-beta8-visual-port";

/**
 * U1 / U3 / V3 / PB8V1 — full-height messenger stack (beta.7 MobileDmShellLayout donor).
 * Presentational only — no domain owners. Search door panels stay parent-owned.
 */

export type MessengerShellLayoutProps = Readonly<{
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}>;

export function MessengerShellLayout(props: MessengerShellLayoutProps) {
  return (
    <div
      className={cn(
        "messenger-shell-layout messenger-shell-layout--pb8v1 flex h-full min-h-0 min-w-0 flex-col overflow-hidden",
        props.narrow ? "messenger-shell-layout-narrow" : null,
        props.className,
      )}
      data-testid="messenger-shell-layout"
      data-obscur-visual={`hfr8 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-narrow={props.narrow ? "true" : "false"}
      data-u1-donor="true"
    >
      <div
        className="messenger-shell-layout-body flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
        data-testid="messenger-shell-layout-body"
      >
        {props.children}
      </div>
    </div>
  );
}
