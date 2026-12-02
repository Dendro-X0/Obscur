/**
 * C2 — presentational thread unread divider.
 * Props only · ≠ Soft L3 invent · ≠ unread sync Pass · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";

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
        "pt-thread-unread-divider unread-divider-surface",
        sticky ? "pt-thread-unread-divider-sticky" : null,
      )}
      data-testid="thread-unread-divider"
      data-c2-donor="true"
      data-unread-message-id={messageId}
      data-sticky={sticky ? "true" : "false"}
      role="separator"
      aria-label={label}
    >
      <span className="pt-thread-unread-divider-label">{label}</span>
    </div>
  );
}
