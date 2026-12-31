import { describe, expect, it } from "vitest";
import { isNearThreadBottom } from "./is-near-thread-bottom";

describe("isNearThreadBottom", () => {
  it("treats bottom distance within default threshold as near", () => {
    expect(isNearThreadBottom({
      scrollTop: 936,
      clientHeight: 400,
      scrollHeight: 1400,
    })).toBe(true);
  });

  it("treats distance beyond threshold as away", () => {
    expect(isNearThreadBottom({
      scrollTop: 0,
      clientHeight: 400,
      scrollHeight: 1400,
    })).toBe(false);
  });

  it("honors custom thresholdPx", () => {
    expect(isNearThreadBottom({
      scrollTop: 900,
      clientHeight: 400,
      scrollHeight: 1400,
      thresholdPx: 50,
    })).toBe(false);
    expect(isNearThreadBottom({
      scrollTop: 900,
      clientHeight: 400,
      scrollHeight: 1400,
      thresholdPx: 120,
    })).toBe(true);
  });
});
