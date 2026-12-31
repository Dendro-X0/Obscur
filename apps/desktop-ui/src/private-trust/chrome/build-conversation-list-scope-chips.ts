/**
 * U28 — presentational conversation-list scope chip defs.
 * ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified · ≠ MainShell.
 */

export type ConversationListScopeId =
  | "unread"
  | "muted"
  | "hideMuted"
  | "pinned"
  | "drafts"
  | "notes";

export type ConversationListScopeChip = Readonly<{
  id: ConversationListScopeId;
  label: string;
  active: boolean;
}>;

export const buildConversationListScopeChips = (params: Readonly<{
  unreadOnly?: boolean;
  mutedOnly?: boolean;
  hideMuted?: boolean;
  pinnedOnly?: boolean;
  draftsOnly?: boolean;
  notesOnly?: boolean;
}>): ReadonlyArray<ConversationListScopeChip> => [
  {
    id: "unread",
    label: "Unread",
    active: params.unreadOnly === true,
  },
  {
    id: "muted",
    label: "Muted",
    active: params.mutedOnly === true,
  },
  {
    id: "hideMuted",
    label: "Hide muted",
    active: params.hideMuted === true,
  },
  {
    id: "pinned",
    label: "Pinned",
    active: params.pinnedOnly === true,
  },
  {
    id: "drafts",
    label: "Drafts",
    active: params.draftsOnly === true,
  },
  {
    id: "notes",
    label: "Notes",
    active: params.notesOnly === true,
  },
];
