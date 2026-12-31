import { describe, expect, it } from "vitest";
import { decodeEditWireV1, encodeEditWireV1, isEditWireV1Body } from "./edit-wire-v1";

describe("edit-wire-v1", () => {
  it("round-trips message edit payload", () => {
    const wire = encodeEditWireV1({
      messageId: "dm-abc",
      body: "revised text",
      editedAtUnixMs: 1_700_000_000_000,
    });
    expect(isEditWireV1Body(wire)).toBe(true);
    expect(decodeEditWireV1(wire)).toEqual({
      v: 1,
      messageId: "dm-abc",
      body: "revised text",
      editedAtUnixMs: 1_700_000_000_000,
    });
  });

  it("refuses plain chat bodies", () => {
    expect(decodeEditWireV1("hello")).toBeNull();
    expect(isEditWireV1Body("hello")).toBe(false);
  });
});
