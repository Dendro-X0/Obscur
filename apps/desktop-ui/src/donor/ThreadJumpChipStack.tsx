/**
 * U4 — presentational jump-chip stack (PWA message-list jump FAB donor pattern).
 * Props/slots only · no scroll owners · ≠ Soft L3 invent · ≠ Tor Verified.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";

export type ThreadJumpChipStackProps = Readonly<{
  children: ReactNode;
  className?: string;
}>;

export function ThreadJumpChipStack(props: ThreadJumpChipStackProps) {
  return (
    <div
      className={cn("pt-thread-jump-chips", "thread-jump-chip-stack", props.className)}
      data-testid="thread-jump-chip-stack"
      data-u4-donor="true"
    >
      {props.children}
    </div>
  );
}
