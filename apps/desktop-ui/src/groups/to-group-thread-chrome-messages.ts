/**
 * U8 — map group thread rows to presentational chrome message shape.
 * ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ delivered invent.
 */

import type { ThreadChromeMessage } from "../private-trust/chrome/build-thread-chrome-items";
import type { GroupThreadMessage } from "./ports";

export type GroupThreadChromeMessage = ThreadChromeMessage & Readonly<{
  eventId: string;
  groupId: string;
  senderPubkey: string;
  plaintext: string;
  createdAtUnixMs: number;
  receivedAtUnixMs: number;
}>;

export const toGroupThreadChromeMessages = (
  messages: ReadonlyArray<GroupThreadMessage>,
): ReadonlyArray<GroupThreadChromeMessage> => (
  messages.map((message) => ({
    ...message,
    id: message.eventId,
    sentAtUnixMs: message.createdAtUnixMs,
  }))
);
