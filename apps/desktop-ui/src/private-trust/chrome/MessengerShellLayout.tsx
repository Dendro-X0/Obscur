import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";

/**
 * U1 / U3 / V3 — full-height messenger stack (PWA MobileDmShellLayout donor).
 * Presentational only — no domain owners.
 * V3: product face — cue-mine chrome retired.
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
        "messenger-shell-layout",
        props.narrow ? "messenger-shell-layout-narrow" : null,
        props.className,
      )}
      data-testid="messenger-shell-layout"
      data-obscur-visual="hfr2"
      data-narrow={props.narrow ? "true" : "false"}
      data-u1-donor="true"
    >
      <div className="messenger-shell-layout-body" data-testid="messenger-shell-layout-body">
        {props.children}
      </div>
    </div>
  );
}
