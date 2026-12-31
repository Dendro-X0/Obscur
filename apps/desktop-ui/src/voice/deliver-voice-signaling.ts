/**
 * R5c — VoiceSignalingPort over deliver/ingest plaintext (T3 home envelope slot).
 * Lab mock deliver proves adapter · live stranger hitch Pass owed.
 */

import type { VoiceSignalMessage, VoiceSignalingPort } from "./signaling";
import { decodeVoiceSignal, encodeVoiceSignal, isVoiceSignalPlaintext } from "./voice-call-signal";

export type DeliverVoiceSignalFn = (params: Readonly<{
  peerId: string;
  plaintext: string;
}>) => Promise<void>;

export type DeliverVoiceSignalingPort = VoiceSignalingPort & Readonly<{
  /** Ingest inbound sealed plaintext (home/T3 receive path). */
  ingestPlaintext: (plaintext: string) => VoiceSignalMessage | null;
}>;

export type CreateDeliverVoiceSignalingPortParams = Readonly<{
  deliver: DeliverVoiceSignalFn;
}>;

export const createDeliverVoiceSignalingPort = (
  params: CreateDeliverVoiceSignalingPortParams,
): DeliverVoiceSignalingPort => {
  const listeners = new Set<(message: VoiceSignalMessage) => void>();

  const fanout = (message: VoiceSignalMessage) => {
    for (const listener of [...listeners]) {
      listener(message);
    }
  };

  return {
    publish: (message) => {
      const plaintext = encodeVoiceSignal(message);
      void params.deliver({
        peerId: message.toPeerId,
        plaintext,
      }).catch(() => {
        // Delivery failures surface via call timeout / hitch honesty — not throw on signal.
      });
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    ingestPlaintext: (plaintext) => {
      if (!isVoiceSignalPlaintext(plaintext)) {
        return null;
      }
      const message = decodeVoiceSignal(plaintext);
      if (!message) {
        return null;
      }
      fanout(message);
      return message;
    },
  };
};
