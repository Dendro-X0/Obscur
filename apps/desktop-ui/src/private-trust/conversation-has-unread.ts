/**
 * K56 — unread for remaster list row: kernel unreadCount and/or chrome unreadIds.
 * Soft L3 invent / push invent not claimed.
 */

export type ConversationUnreadRow = Readonly<{
  id: string;
  unreadCount?: number;
}>;

const normalizeId = (id: string): string => id.trim().toLowerCase();

export const conversationHasUnread = (
  row: ConversationUnreadRow,
  unreadIds: ReadonlyArray<string> | ReadonlySet<string>,
): boolean => {
  if (typeof row.unreadCount === "number" && row.unreadCount > 0) {
    return true;
  }
  const id = normalizeId(row.id);
  if (!id) {
    return false;
  }
  const unreadList = Array.isArray(unreadIds)
    ? unreadIds
    : Array.from(unreadIds);
  return unreadList.some((entry) => normalizeId(entry) === id);
};

/** Badge count: prefer kernel unreadCount when positive, else 1 if in unreadIds. */
export const conversationUnreadBadgeCount = (
  row: ConversationUnreadRow,
  unreadIds: ReadonlyArray<string> | ReadonlySet<string>,
): number => {
  if (typeof row.unreadCount === "number" && row.unreadCount > 0) {
    return row.unreadCount;
  }
  return conversationHasUnread(row, unreadIds) ? 1 : 0;
};
