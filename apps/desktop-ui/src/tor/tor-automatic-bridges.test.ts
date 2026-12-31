import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  describeTorAutomaticBridgesHonesty,
  parseTorAutomaticBridges,
  readTorAutomaticBridges,
  writeTorAutomaticBridges,
} from "./tor-automatic-bridges";

describe("tor-automatic-bridges (R6e3)", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
      dispatchEvent: vi.fn(),
    });
  });

  it("defaults false · persists residue · honesty refuses Verified/Ready invent", () => {
    expect(parseTorAutomaticBridges(undefined)).toBe(false);
    const profileId = `r6e3-${Date.now()}`;
    expect(readTorAutomaticBridges(profileId)).toBe(false);
    expect(writeTorAutomaticBridges(profileId, true)).toBe(true);
    expect(readTorAutomaticBridges(profileId)).toBe(true);
    expect(describeTorAutomaticBridgesHonesty(true)).toContain("≠ Tor Verified");
    expect(describeTorAutomaticBridgesHonesty(true)).toContain("≠ Ready invent");
    expect(describeTorAutomaticBridgesHonesty(false)).toContain("≠ Tor Verified");
  });
});
