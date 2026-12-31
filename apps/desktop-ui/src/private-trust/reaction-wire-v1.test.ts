import { describe, expect, it } from "vitest";
import { MESSAGE_REACTION_EMOJI } from "./chrome/message-reaction-emoji";
import {
  decodeReactionWireV1,
  encodeReactionWireV1,
  isReactionWireV1Body,
} from "./reaction-wire-v1";

describe("reaction-wire-v1", () => {
  it("round-trips reaction payload", () => {
    const emoji = MESSAGE_REACTION_EMOJI[0]!;
    const wire = encodeReactionWireV1({
      messageId: "dm-1",
      emoji,
      active: true,
    });
    expect(isReactionWireV1Body(wire)).toBe(true);
    expect(decodeReactionWireV1(wire)).toEqual({
      v: 1,
      messageId: "dm-1",
      emoji,
      active: true,
    });
  });

  it("refuses plain chat bodies", () => {
    expect(decodeReactionWireV1("hello")).toBeNull();
    expect(isReactionWireV1Body("hello")).toBe(false);
  });
});
