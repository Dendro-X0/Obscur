import { describe, expect, it } from "vitest";
import { createLabSignalingBus } from "./signaling";

describe("lab signaling bus (R5b)", () => {
  it("fans out messages to subscribers", () => {
    const bus = createLabSignalingBus();
    const seen: string[] = [];
    const unsub = bus.subscribe((message) => {
      seen.push(message.kind);
    });
    bus.publish({
      kind: "offer",
      callId: "c1",
      fromPeerId: "a",
      toPeerId: "b",
      sdp: "o",
      callType: "voice",
    });
    expect(seen).toEqual(["offer"]);
    unsub();
    bus.publish({
      kind: "answer",
      callId: "c1",
      fromPeerId: "b",
      toPeerId: "a",
      sdp: "a",
    });
    expect(seen).toEqual(["offer"]);
  });
});
