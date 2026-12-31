import { describe, expect, it } from "vitest";
import { formatByteLength } from "./format-bytes";

describe("formatByteLength", () => {
  it("formats common sizes", () => {
    expect(formatByteLength(0)).toBe("0 B");
    expect(formatByteLength(512)).toBe("512 B");
    expect(formatByteLength(2048)).toBe("2.0 KB");
    expect(formatByteLength(1_500_000)).toBe("1.4 MB");
  });
});
