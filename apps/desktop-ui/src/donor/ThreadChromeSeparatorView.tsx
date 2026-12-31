/**
 * U4 / PB8V1 — presentational day / unread separator (beta.7 chrome).
 * Props only · no unread sync · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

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
        "thread-chrome-separator thread-chrome-separator--pb8v1",
        "flex items-center justify-center gap-3 py-2",
        props.className,
      )}
      data-testid={isUnread ? "thread-unread-divider" : "thread-day-separator"}
      data-u4-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-separator-kind={props.kind}
      data-sticky={sticky ? "true" : "false"}
      data-unread-message-id={isUnread ? messageId : undefined}
      role="separator"
      aria-label={label}
    >
      {!isUnread ? <span className="h-px min-w-0 flex-1 bg-border/60" aria-hidden /> : null}
      <span
        className={cn(
          isUnread
            ? "pt-thread-unread-divider-label rounded-full border border-[color-mix(in_oklch,var(--primary)_35%,transparent)] bg-[color-mix(in_oklch,var(--primary)_12%,transparent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[color:var(--primary)]"
            : "pt-thread-day-separator-label rounded-full border border-border/60 bg-card/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-md",
        )}
      >
        {label}
      </span>
      {!isUnread ? <span className="h-px min-w-0 flex-1 bg-border/60" aria-hidden /> : null}
    </div>
  );
}
