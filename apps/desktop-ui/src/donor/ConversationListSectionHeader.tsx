/**
 * U5 — presentational conversation list section header.
 * Props only · ≠ Soft L3 invent · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";

export type ConversationListSectionHeaderProps = Readonly<{
  label: string;
  sectionId?: string;
  className?: string;
}>;

export function ConversationListSectionHeader(props: ConversationListSectionHeaderProps) {
  const label = props.label.trim() || "Chats";
  return (
    <div
      className={cn(
        "pt-conversation-list-section-header",
        "conversation-list-section-header",
        props.className,
      )}
      data-testid="conversation-list-section-header"
      data-section-id={props.sectionId?.trim() || undefined}
      data-u5-donor="true"
      role="presentation"
    >
      <span className="pt-conversation-list-section-header-label muted">{label}</span>
    </div>
  );
}
