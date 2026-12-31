/**
 * U4 / PB8V1 — presentational empty-thread surface (beta.7 EmptyState densify).
 * Props/slots only · no Continuity invent · ≠ Soft L3 invent · ≠ Tor Verified · ≠ Search.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { EmptyState } from "@dweb/ui-kit/empty-state";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type EmptyThreadSurfaceProps = Readonly<{
  title: string;
  description: string;
  variantTestId: string;
  compact?: boolean;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}>;

export function EmptyThreadSurface(props: EmptyThreadSurfaceProps) {
  const compact = props.compact === true;
  return (
    <div
      className={cn(
        compact ? "pt-empty pt-empty-compact" : "pt-empty",
        "empty-thread-surface empty-thread-surface--pb8v1 flex flex-1 flex-col items-center justify-center",
        props.className,
      )}
      data-testid={props.variantTestId}
      data-obscur-visual={`ga1a ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-messenger-visual="mf2"
      data-density={compact ? "compact" : "default"}
      data-u4-donor="true"
    >
      {props.children}
      <EmptyState
        type="chats"
        title={props.title}
        description={props.description}
        className={cn(
          "w-full max-w-md bg-transparent",
          compact ? "min-h-[8rem] p-4" : "min-h-[12rem] p-6",
        )}
      />
      {props.actions ? (
        <div className="pt-empty-actions mt-4" data-testid="empty-thread-surface-actions">
          {props.actions}
        </div>
      ) : null}
    </div>
  );
}
