import { describe, expect, it, vi } from "vitest";
import {
  ingestInboundVoiceSignalsFromMessages,
  shouldHideVoiceSignalBody,
} from "./ingest-carrier-plaintext";
import { encodeVoiceSignal } from "./voice-call-signal";
import type { VoicePorts } from "./ports";

describe("ingest carrier plaintext (R5d)", () => {
  it("hides voice-signal bodies", () => {
    const wire = encodeVoiceSignal({
      kind: "offer",
      callId: "c1",
      fromPeerId: "aa",
      toPeerId: "bb",
      sdp: "o",
      callType: "voice",
    });
    expect(shouldHideVoiceSignalBody(wire)).toBe(true);
    expect(shouldHideVoiceSignalBody("hello")).toBe(false);
  });

  it("ingests only inbound signal rows", () => {
    const ingestCarrierPlaintext = vi.fn((plaintext: string) => plaintext.startsWith("obscur.voice"));
    const ports = { ingestCarrierPlaintext } as unknown as VoicePorts;
    const wire = encodeVoiceSignal({
      kind: "answer",
      callId: "c1",
      fromPeerId: "bb",
      toPeerId: "aa",
      sdp: "a",
    });
    const count = ingestInboundVoiceSignalsFromMessages(ports, [
      { body: wire, direction: "in" },
      { body: wire, direction: "out" },
      { body: "hi", direction: "in" },
    ]);
    expect(count).toBe(1);
    expect(ingestCarrierPlaintext).toHaveBeenCalledTimes(2);
  });
});
