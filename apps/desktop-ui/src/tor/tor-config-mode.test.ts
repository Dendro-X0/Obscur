import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  parseTorConfigMode,
  readTorConfigMode,
  writeTorConfigMode,
} from "./tor-config-mode";

describe("tor-config-mode (R6i)", () => {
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
    expect(parseTorConfigMode(undefined)).toBe("basic");
    expect(parseTorConfigMode("advanced")).toBe("advanced");
    expect(parseTorConfigMode("nope")).toBe("basic");
    const profileId = `r6i-mode-${Date.now()}`;
    expect(readTorConfigMode(profileId)).toBe("basic");
    expect(writeTorConfigMode(profileId, "advanced")).toBe("advanced");
    expect(readTorConfigMode(profileId)).toBe("advanced");
    expect(writeTorConfigMode(profileId, "basic")).toBe("basic");
    expect(readTorConfigMode(profileId)).toBe("basic");
  });
});
