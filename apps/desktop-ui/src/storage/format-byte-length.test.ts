import { describe, expect, it } from "vitest";
import { formatByteLength } from "./format-byte-length";

describe("formatByteLength", () => {
  it("formats bytes KB MB", () => {
    expect(formatByteLength(0)).toBe("0 B");
    expect(formatByteLength(512)).toBe("512 B");
    expect(formatByteLength(2048)).toBe("2.0 KB");
    expect(formatByteLength(1_500_000)).toBe("1.4 MB");
  });
});
