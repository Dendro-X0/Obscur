import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  parseRelayConfigMode,
  readRelayConfigMode,
  writeRelayConfigMode,
} from "./relay-config-mode";

describe("relay-config-mode (R6j)", () => {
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

  it("defaults to basic · persists advanced", () => {
    expect(parseRelayConfigMode(undefined)).toBe("basic");
    expect(parseRelayConfigMode("advanced")).toBe("advanced");
    const profileId = `r6j-mode-${Date.now()}`;
    expect(readRelayConfigMode(profileId)).toBe("basic");
    expect(writeRelayConfigMode(profileId, "advanced")).toBe("advanced");
    expect(readRelayConfigMode(profileId)).toBe("advanced");
    expect(writeRelayConfigMode(profileId, "basic")).toBe("basic");
    expect(readRelayConfigMode(profileId)).toBe("basic");
  });
});

