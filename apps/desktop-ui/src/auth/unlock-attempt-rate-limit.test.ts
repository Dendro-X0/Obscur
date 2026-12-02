/** @vitest-environment jsdom */
import { beforeEach, describe, expect, it } from "vitest";
import {
  __resetUnlockRateLimitForTests,
  assertUnlockRateLimit,
  BACKOFF_START_FAILURE,
  BASE_BACKOFF_MS,
  checkUnlockRateLimit,
  clearUnlockRateLimit,
  computeUnlockBackoffMs,
  MAX_BACKOFF_MS,
  recordUnlockFailure,
  UnlockRateLimitError,
} from "./unlock-attempt-rate-limit";

describe("K2b remaster unlock-attempt-rate-limit", () => {
  beforeEach(() => {
    __resetUnlockRateLimitForTests();
  });

  it("pins constants to kernel fixtures", () => {
    expect(BACKOFF_START_FAILURE).toBe(3);
    expect(BASE_BACKOFF_MS).toBe(2_000);
    expect(MAX_BACKOFF_MS).toBe(300_000);
  });

  it("allows first failures without backoff", () => {
    expect(computeUnlockBackoffMs(1)).toBe(0);
    expect(computeUnlockBackoffMs(2)).toBe(0);
    recordUnlockFailure("default", 1_000);
    recordUnlockFailure("default", 2_000);
    expect(checkUnlockRateLimit("default", 2_500).allowed).toBe(true);
  });

  it("applies exponential backoff after third failure", () => {
    recordUnlockFailure("default", 10_000);
    recordUnlockFailure("default", 10_100);
    recordUnlockFailure("default", 10_200);
    const gate = checkUnlockRateLimit("default", 10_250);
    expect(gate.allowed).toBe(false);
    expect(gate.retryAfterMs).toBeGreaterThan(0);
    expect(() => assertUnlockRateLimit("default", 10_250)).toThrow(UnlockRateLimitError);
  });

  it("clears limit after successful unlock", () => {
    recordUnlockFailure("default", 10_000);
    recordUnlockFailure("default", 10_100);
    recordUnlockFailure("default", 10_200);
    clearUnlockRateLimit("default");
    expect(checkUnlockRateLimit("default", 10_250).allowed).toBe(true);
  });

  it("caps backoff at five minutes", () => {
    expect(computeUnlockBackoffMs(20)).toBe(300_000);
  });
});
