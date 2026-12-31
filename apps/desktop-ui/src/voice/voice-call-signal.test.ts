import { describe, expect, it } from "vitest";
import {
  decodeVoiceSignal,
  encodeVoiceSignal,
  isVoiceSignalPlaintext,
  VOICE_SIGNAL_PREFIX,
} from "./voice-call-signal";

describe("voice-call-signal codec (R5c)", () => {
  it("round-trips offer/answer/ice", () => {
    const offer = encodeVoiceSignal({
      kind: "offer",
      callId: "c1",
      fromPeerId: "AA",
      toPeerId: "BB",
      sdp: "v=0",
      callType: "video",
    });
    expect(offer.startsWith(VOICE_SIGNAL_PREFIX)).toBe(true);
    expect(isVoiceSignalPlaintext(offer)).toBe(true);
    expect(decodeVoiceSignal(offer)).toEqual({
      kind: "offer",
      callId: "c1",
      fromPeerId: "aa",
      toPeerId: "bb",
      sdp: "v=0",
      callType: "video",
    });

    const answer = encodeVoiceSignal({
      kind: "answer",
      callId: "c1",
      fromPeerId: "bb",
      toPeerId: "aa",
      sdp: "v=1",
    });
    expect(decodeVoiceSignal(answer)?.kind).toBe("answer");

    const ice = encodeVoiceSignal({
      kind: "ice",
      callId: "c1",
      fromPeerId: "aa",
      toPeerId: "bb",
      candidate: "{\"candidate\":\"x\"}",
    });
    expect(decodeVoiceSignal(ice)?.kind).toBe("ice");
  });

  it("refuses self-peer and non-signal plaintext", () => {
    expect(() => encodeVoiceSignal({
      kind: "answer",
      callId: "c1",
      fromPeerId: "aa",
      toPeerId: "aa",
      sdp: "x",
    })).toThrow(/voice_signal/);
    expect(decodeVoiceSignal("hello")).toBeNull();
    expect(isVoiceSignalPlaintext("obscur.trust.invite.v1:{}")).toBe(false);
  });
});
