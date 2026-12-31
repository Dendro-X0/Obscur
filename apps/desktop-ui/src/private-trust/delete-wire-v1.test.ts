import { describe, expect, it } from "vitest";
import {
  decodeDeleteWireV1,
  encodeDeleteWireV1,
  isDeleteWireV1Body,
} from "./delete-wire-v1";

describe("delete-wire-v1", () => {
  it("round-trips message delete payload", () => {
    const wire = encodeDeleteWireV1({
      messageId: "dm-abc",
      deletedAtUnixMs: 1_700_000_000_000,
    });
    expect(isDeleteWireV1Body(wire)).toBe(true);
    expect(decodeDeleteWireV1(wire)).toEqual({
      v: 1,
      messageId: "dm-abc",
      deletedAtUnixMs: 1_700_000_000_000,
    });
  });

  it("refuses plain chat bodies", () => {
    expect(decodeDeleteWireV1("hello")).toBeNull();
    expect(isDeleteWireV1Body("hello")).toBe(false);
  });
});
