import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearTorStatusProbeCacheForTests,
  mapTauriTorStatusSnapshot,
  probeTorStatusViaTauri,
  TOR_STATUS_CACHE_TTL_MS,
  TOR_STATUS_CMD,
} from "./tauri-tor-status";

describe("tauri-tor-status (R6n / N1R1)", () => {
  afterEach(() => {
    clearTorStatusProbeCacheForTests();
  });

  it("maps lifecycleReady to remaster ready · never claims Verified", () => {
    const probed = mapTauriTorStatusSnapshot({
      state: "connected",
      lifecycleReady: true,
      gatewayReachable: true,
      proxyUrl: "socks5h://127.0.0.1:9050",
      detail: "Bootstrapped 100%",
    });
    expect(probed.phase).toBe("ready");
    expect(probed.ok).toBe(true);
    expect(probed.socks).toContain("socks5h");
  });

  it("maps starting without lifecycle to starting", () => {
    const probed = mapTauriTorStatusSnapshot({
      state: "starting",
      lifecycleReady: false,
      gatewayReachable: true,
      bootstrapPercent: 75,
    });
    expect(probed.phase).toBe("starting");
  });

  it("maps unreachable gateway to unavailable", () => {
    const probed = mapTauriTorStatusSnapshot({
      state: "stopped",
      lifecycleReady: false,
      gatewayReachable: false,
    });
    expect(probed.phase).toBe("unavailable");
    expect(probed.ok).toBe(false);
  });

  it("probe returns null when invoke missing", async () => {
    expect(await probeTorStatusViaTauri({ invoke: null })).toBeNull();
  });

  it("probe invokes get_tor_status", async () => {
    const invoke = vi.fn(async () => ({
      state: "connected",
      lifecycleReady: true,
      gatewayReachable: true,
      proxyUrl: "socks5h://127.0.0.1:9050",
    }));
    const probed = await probeTorStatusViaTauri({ invoke });
    expect(invoke).toHaveBeenCalledWith(TOR_STATUS_CMD);
    expect(probed?.phase).toBe("ready");
  });

  it("N1R1 cache skips invoke within TTL · forceFresh bypasses", async () => {
    const invoke = vi.fn(async () => ({
      state: "connected",
      lifecycleReady: true,
      gatewayReachable: true,
      proxyUrl: "socks5h://127.0.0.1:9050",
    }));
    const t0 = 1_000_000;
    await probeTorStatusViaTauri({ invoke, nowMs: t0 });
    await probeTorStatusViaTauri({ invoke, nowMs: t0 + 1_000 });
    expect(invoke).toHaveBeenCalledTimes(1);
    await probeTorStatusViaTauri({
      invoke,
      nowMs: t0 + TOR_STATUS_CACHE_TTL_MS + 1,
    });
    expect(invoke).toHaveBeenCalledTimes(2);
    await probeTorStatusViaTauri({
      invoke,
      forceFresh: true,
      nowMs: t0 + TOR_STATUS_CACHE_TTL_MS + 2,
    });
    expect(invoke).toHaveBeenCalledTimes(3);
  });
});

