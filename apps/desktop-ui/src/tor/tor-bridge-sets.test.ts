import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  bridgeSetIdForConfig,
  cycleTorBridgeSet,
  parseTorBridgeSetId,
  readTorBridgeSetRegistry,
  selectTorBridgeSet,
  seedTorBridgeSetRegistry,
  upsertTorBridgeSet,
} from "./tor-bridge-sets";
import { applyObfs4Preset, applySnowflakePreset } from "./tor-bridges";

describe("tor-bridge-sets (R6e1)", () => {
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

  it("seeds recommended + snowflake presets · ≠ Tor Verified in switch honesty", () => {
    const seed = seedTorBridgeSetRegistry();
    expect(seed.sets.recommended.source).toBe("obfs4");
    expect(seed.sets.snowflake.source).toBe("snowflake");
    expect(seed.sets.recommended.lines.length).toBeGreaterThan(0);
    expect(seed.sets.imported.lines).toHaveLength(0);

    const profileId = `r6e1-${Date.now()}`;
    const selected = selectTorBridgeSet(profileId, "snowflake");
    expect(selected.registry.activeId).toBe("snowflake");
    expect(selected.config.source).toBe("snowflake");
    expect(selected.honesty).toContain("≠ Tor Verified");
    expect(selected.honesty).not.toMatch(/Verified\s*Pass/i);
  });

  it("upserts slots and cycles prev/next", () => {
    const profileId = `r6e1-cycle-${Date.now()}`;
    upsertTorBridgeSet(profileId, applyObfs4Preset());
    expect(readTorBridgeSetRegistry(profileId).activeId).toBe("recommended");

    upsertTorBridgeSet(profileId, applySnowflakePreset());
    expect(readTorBridgeSetRegistry(profileId).activeId).toBe("snowflake");

    const next = cycleTorBridgeSet(profileId, 1);
    expect(next.registry.activeId).toBe("imported");
    expect(next.honesty).toContain("empty");

    const prev = cycleTorBridgeSet(profileId, -1);
    expect(prev.registry.activeId).toBe("snowflake");
  });

  it("maps config source to slot ids", () => {
    expect(parseTorBridgeSetId("custom")).toBe("custom");
    expect(bridgeSetIdForConfig(applyObfs4Preset())).toBe("recommended");
    expect(bridgeSetIdForConfig(applySnowflakePreset())).toBe("snowflake");
    expect(bridgeSetIdForConfig({ useBridges: true, lines: ["Bridge x"], source: "tb_import" }))
      .toBe("imported");
    expect(bridgeSetIdForConfig({ useBridges: true, lines: ["Bridge x"], source: "custom" }))
      .toBe("custom");
  });
});
