import { describe, expect, it } from "vitest";
import {
  decodePeerSignalsWireV1,
  encodePeerSignalsDeliveryWireV1,
  encodePeerSignalsPresenceWireV1,
  encodePeerSignalsTypingWireV1,
  isPeerSignalsWireV1Body,
} from "./peer-signals-wire-v1";

describe("peer-signals-wire-v1", () => {
  it("round-trips typing · presence · delivery", () => {
    const typing = encodePeerSignalsTypingWireV1({ isTyping: true });
    expect(isPeerSignalsWireV1Body(typing)).toBe(true);
    expect(decodePeerSignalsWireV1(typing)).toEqual({
      v: 1,
      kind: "typing",
      isTyping: true,
    });

    const presence = encodePeerSignalsPresenceWireV1({ lastSeenAtMs: 1_703_000_000_000 });
    expect(decodePeerSignalsWireV1(presence)).toEqual({
      v: 1,
      kind: "presence",
      lastSeenAtMs: 1_703_000_000_000,
    });

    const delivery = encodePeerSignalsDeliveryWireV1({ messageEventId: "evt-1" });
    expect(decodePeerSignalsWireV1(delivery)).toEqual({
      v: 1,
      kind: "delivery",
      messageEventId: "evt-1",
    });
  });

  it("refuses garbage · non-prefix", () => {
    expect(decodePeerSignalsWireV1("hello")).toBeNull();
    expect(decodePeerSignalsWireV1("obscur-peer-sig-v1:{")).toBeNull();
    expect(isPeerSignalsWireV1Body("obscur-react-v1:{}")).toBe(false);
  });
});
