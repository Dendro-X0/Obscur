/**
 * C2 / PB8V1 — presentational thread unread divider (beta.7 pill cue).
 * Props only · ≠ Soft L3 invent · ≠ unread sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type UnreadDividerSurfaceProps = Readonly<{
  label?: string;
  messageId?: string;
  sticky?: boolean;
}>;

export function UnreadDividerSurface(props: UnreadDividerSurfaceProps = {}) {
  const label = (props.label ?? "New messages").trim() || "New messages";
  const messageId = props.messageId?.trim() || undefined;
  const sticky = props.sticky === true;
  return (
    <div
      className={cn(
        "pt-thread-unread-divider unread-divider-surface unread-divider-surface--pb8v1",
        "flex items-center gap-3 py-2",
        sticky ? "pt-thread-unread-divider-sticky" : null,
      )}
      data-testid="thread-unread-divider"
      data-c2-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-unread-message-id={messageId}
      data-sticky={sticky ? "true" : "false"}
      role="separator"
      aria-label={label}
    >
      <span className="h-px min-w-0 flex-1 bg-border/70" aria-hidden />
      <span
        className={cn(
          "pt-thread-unread-divider-label",
          "rounded-full border border-[color-mix(in_oklch,var(--primary)_35%,transparent)]",
          "bg-[color-mix(in_oklch,var(--primary)_12%,transparent)] px-2.5 py-0.5",
          "text-[10px] font-bold uppercase tracking-[0.12em] text-[color:var(--primary)]",
        )}
      >
        {label}
      </span>
      <span className="h-px min-w-0 flex-1 bg-border/70" aria-hidden />
    </div>
  );
}
