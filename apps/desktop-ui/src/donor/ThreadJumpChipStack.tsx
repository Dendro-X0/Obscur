/**
 * U4 / PB8V1 — presentational jump-chip stack (beta.7 message-list FAB stack).
 * Props/slots only · no scroll owners · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ThreadJumpChipStackProps = Readonly<{
  children: ReactNode;
  className?: string;
}>;

export function ThreadJumpChipStack(props: ThreadJumpChipStackProps) {
  return (
    <div
      className={cn(
        "pt-thread-jump-chips thread-jump-chip-stack thread-jump-chip-stack--pb8v1",
        "flex flex-col items-end gap-2",
        props.className,
      )}
      data-testid="thread-jump-chip-stack"
      data-u4-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {props.children}
    </div>
  );
}
