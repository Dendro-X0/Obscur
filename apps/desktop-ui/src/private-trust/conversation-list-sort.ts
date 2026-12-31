/**
 * R102 — local chats conversation list sort polish.
 * ≠ Soft L3 invent · ≠ Continuity invent.
 */

export type ConversationListSort =
  | "name-asc"
  | "name-desc"
  | "newest"
  | "oldest";

export const CONVERSATION_LIST_SORTS: ReadonlyArray<ConversationListSort> = [
  "newest",
  "oldest",
  "name-asc",
  "name-desc",
];

export const nextConversationListSort = (
  current: ConversationListSort,
): ConversationListSort => {
  const index = CONVERSATION_LIST_SORTS.indexOf(current);
  return CONVERSATION_LIST_SORTS[(index + 1) % CONVERSATION_LIST_SORTS.length]!;
};

export const conversationListSortLabel = (mode: ConversationListSort): string => {
  switch (mode) {
    case "name-asc":
      return "Name A–Z";
    case "name-desc":
      return "Name Z–A";
    case "newest":
      return "Newest";
    case "oldest":
      return "Oldest";
  }
};

export type ConversationListSortRow = Readonly<{
  peerLabel: string;
  updatedAtUnixMs: number;
}>;

export const compareConversationListRows = (
  a: ConversationListSortRow,
  b: ConversationListSortRow,
  mode: ConversationListSort,
): number => {
  switch (mode) {
    case "name-asc":
      return a.peerLabel.localeCompare(b.peerLabel);
    case "name-desc":
      return b.peerLabel.localeCompare(a.peerLabel);
    case "newest":
      return b.updatedAtUnixMs - a.updatedAtUnixMs;
    case "oldest":
      return a.updatedAtUnixMs - b.updatedAtUnixMs;
  }
};
