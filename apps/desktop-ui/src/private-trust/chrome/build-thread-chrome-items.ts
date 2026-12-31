/**
 * U5 — build presentational thread chrome sequence (day · unread · message).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ delivered invent.
 */

import { formatThreadDayLabel, threadDayKey } from "./format-thread-day-label";

export type ThreadChromeMessage = Readonly<{
  id: string;
  sentAtUnixMs: number;
}>;

export type ThreadChromeDayItem = Readonly<{
  kind: "day";
  key: string;
  label: string;
}>;

export type ThreadChromeUnreadItem = Readonly<{
  kind: "unread";
  key: string;
}>;

export type ThreadChromeMessageItem<T extends ThreadChromeMessage> = Readonly<{
  kind: "message";
  key: string;
  message: T;
}>;

export type ThreadChromeItem<T extends ThreadChromeMessage> =
  | ThreadChromeDayItem
  | ThreadChromeUnreadItem
  | ThreadChromeMessageItem<T>;

export const buildThreadChromeItems = <T extends ThreadChromeMessage>(
  messages: ReadonlyArray<T>,
  params: Readonly<{
    nowUnixMs?: number;
    firstUnreadMessageId?: string | null;
  }> = {},
): ReadonlyArray<ThreadChromeItem<T>> => {
  const nowUnixMs = params.nowUnixMs ?? Date.now();
  const firstUnread = params.firstUnreadMessageId?.trim() || null;
  const out: ThreadChromeItem<T>[] = [];
  let lastDayKey = "";
  /** MB1b — skip duplicate message ids so React keys stay unique. */
  const seenMessageIds = new Set<string>();

  for (const message of messages) {
    const messageId = message.id.trim();
    if (messageId && seenMessageIds.has(messageId)) {
      continue;
    }
    if (messageId) {
      seenMessageIds.add(messageId);
    }
    const dayKey = threadDayKey(message.sentAtUnixMs);
    if (dayKey && dayKey !== lastDayKey) {
      lastDayKey = dayKey;
      out.push({
        kind: "day",
        key: `day:${dayKey}`,
        label: formatThreadDayLabel(message.sentAtUnixMs, nowUnixMs),
      });
    }
    if (firstUnread && message.id === firstUnread) {
      out.push({
        kind: "unread",
        key: `unread:${message.id}`,
      });
    }
    out.push({
      kind: "message",
      key: `msg:${message.id}`,
      message,
    });
  }

  return out;
};
