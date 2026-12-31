import { beforeEach, describe, expect, it, vi } from "vitest";
import { readViteSettingsResidue } from "./vite-settings-residue";
import {
  applyDefaultPublicRelayPack,
  REMASTER_DEFAULT_PUBLIC_RELAY_URLS,
} from "./remaster-relay-presets";

describe("remaster-relay-presets (R6j)", () => {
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

  it("writes Default Stable public pack into residue · ≠ live mesh invent", () => {
    const profileId = `r6j-pack-${Date.now()}`;
    const next = applyDefaultPublicRelayPack(profileId);
    expect(next.relayList).toHaveLength(REMASTER_DEFAULT_PUBLIC_RELAY_URLS.length);
    expect(next.relayList.every((row) => row.enabled)).toBe(true);
    expect(next.relayList.map((row) => row.url)).toEqual([
      ...REMASTER_DEFAULT_PUBLIC_RELAY_URLS,
    ]);
    expect(readViteSettingsResidue(profileId).relayList).toEqual(next.relayList);
  });
});
