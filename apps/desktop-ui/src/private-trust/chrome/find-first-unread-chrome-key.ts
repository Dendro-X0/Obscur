/**
 * U7 — resolve presentational first-unread chrome key / target id.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ push invent.
 */

export type FindFirstUnreadChromeKeyParams = Readonly<{
  firstUnreadMessageId?: string | null;
}>;

export const findFirstUnreadChromeKey = (
  params: FindFirstUnreadChromeKeyParams,
): string | null => {
  const id = params.firstUnreadMessageId?.trim() || "";
  if (!id) {
    return null;
  }
  return `unread:${id}`;
};

export const findFirstUnreadMessageId = (
  params: FindFirstUnreadChromeKeyParams,
): string | null => {
  const id = params.firstUnreadMessageId?.trim() || "";
  return id || null;
};
