/**
 * U4 — presentational day / unread separator (PWA message-list chrome donor).
 * Props only · no unread sync · ≠ Soft L3 invent · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";

export type ThreadChromeSeparatorKind = "day" | "unread";

export type ThreadChromeSeparatorViewProps = Readonly<{
  kind: ThreadChromeSeparatorKind;
  label: string;
  sticky?: boolean;
  messageId?: string;
  className?: string;
}>;

export function ThreadChromeSeparatorView(props: ThreadChromeSeparatorViewProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const sticky = props.sticky === true;
  const isUnread = props.kind === "unread";
  const messageId = props.messageId?.trim() || undefined;

  return (
    <div
      className={cn(
        isUnread ? "pt-thread-unread-divider" : "pt-thread-day-separator",
        sticky
          ? (isUnread ? "pt-thread-unread-divider-sticky" : "pt-thread-day-separator-sticky")
          : null,
        "thread-chrome-separator",
        props.className,
      )}
      data-testid={isUnread ? "thread-unread-divider" : "thread-day-separator"}
      data-u4-donor="true"
      data-separator-kind={props.kind}
      data-sticky={sticky ? "true" : "false"}
      data-unread-message-id={isUnread ? messageId : undefined}
      role="separator"
      aria-label={label}
    >
      <span
        className={cn(
          isUnread ? "pt-thread-unread-divider-label" : "pt-thread-day-separator-label muted",
        )}
      >
        {label}
      </span>
    </div>
  );
}
