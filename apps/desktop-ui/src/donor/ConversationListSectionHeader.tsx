/**
 * U5 / PB8V1 — presentational conversation list section header (beta.7 DIRECT MESSAGES cue).
 * Props only · ≠ Soft L3 invent · ≠ Tor Verified · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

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
        "pt-conversation-list-section-header conversation-list-section-header conversation-list-section-header--pb8v1",
        "flex items-center gap-1.5 px-3 py-2",
        props.className,
      )}
      data-testid="conversation-list-section-header"
      data-section-id={props.sectionId?.trim() || undefined}
      data-u5-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="presentation"
    >
      <span
        className="pt-conversation-list-section-header-label text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
      </span>
      <span className="text-[10px] text-muted-foreground opacity-60" aria-hidden>▾</span>
    </div>
  );
}
