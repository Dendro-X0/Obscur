/**
 * U4 — presentational empty-thread surface (PWA EmptyState donor pattern).
 * Props/slots only · no Continuity invent · ≠ Soft L3 invent · ≠ Tor Verified.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { EmptyState } from "@dweb/ui-kit/empty-state";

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
        "empty-thread-surface",
        props.className,
      )}
      data-testid={props.variantTestId}
      data-obscur-visual="hfr2"
      data-density={compact ? "compact" : "default"}
      data-u4-donor="true"
    >
      {props.children}
      <EmptyState
        type="chats"
        title={props.title}
        description={props.description}
        className={compact ? "min-h-[8rem] p-3" : "min-h-[12rem] p-4"}
      />
      {props.actions ? (
        <div className="pt-empty-actions" data-testid="empty-thread-surface-actions">
          {props.actions}
        </div>
      ) : null}
    </div>
  );
}
