/**
 * U9 / U84 — presentational conversation list section header.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ Tor Verified.
 * Cue theater retired (SL3F-EMFILE) · prefer donor ConversationListSectionHeader.
 */

export type ConversationListSectionHeaderViewProps = Readonly<{
  label: string;
  sectionId?: string;
}>;

export function ConversationListSectionHeaderView(
  props: ConversationListSectionHeaderViewProps,
) {
  const label = props.label.trim() || "Chats";
  return (
    <div
      className="pt-conversation-list-section-header"
      data-testid="conversation-list-section-header"
      data-section-id={props.sectionId?.trim() || undefined}
      role="presentation"
    >
      <span className="pt-conversation-list-section-header-label muted">{label}</span>
    </div>
  );
}
