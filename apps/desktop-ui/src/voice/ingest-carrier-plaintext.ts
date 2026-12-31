/**
 * R5d — scan inbound thread rows for voice-signal plaintext.
 */

import type { VoicePorts } from "./ports";
import { isVoiceSignalPlaintext } from "./voice-call-signal";

export type VoiceSignalThreadRow = Readonly<{
  body: string;
  direction: "in" | "out";
}>;

/** Hide carrier control bodies from chat bubbles. */
export const shouldHideVoiceSignalBody = (body: string): boolean => (
  isVoiceSignalPlaintext(body)
);

export const ingestInboundVoiceSignalsFromMessages = (
  ports: VoicePorts | null | undefined,
  messages: ReadonlyArray<VoiceSignalThreadRow>,
): number => {
  const ingest = ports?.ingestCarrierPlaintext;
  if (!ingest) {
    return 0;
  }
  let count = 0;
  for (const row of messages) {
    if (row.direction !== "in") {
      continue;
    }
    if (ingest(row.body)) {
      count += 1;
    }
  }
  return count;
};
