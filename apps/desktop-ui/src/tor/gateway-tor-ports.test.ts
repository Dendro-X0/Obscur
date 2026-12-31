import { describe, expect, it, vi } from "vitest";
import { createGatewayTorPorts } from "./gateway-tor-ports";

describe("gateway-tor-ports (R6d2)", () => {
  it("refresh with preference on maps gateway ready", async () => {
    const profileId = `gw-tor-${Date.now()}`;
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        state: "ready",
        bootstrapReady: true,
        socks: "socks5h://127.0.0.1:9050",
      }),
    })) as unknown as typeof fetch;

    const ports = createGatewayTorPorts({ profileId, fetchImpl });
    ports.setPreference("on");
    const status = await ports.refreshStatus();
    expect(status.preference).toBe("on");
    expect(status.phase).toBe("ready");
    expect(status.honesty.badge).toBe("ready");
    expect(status.honesty.torVerifiedClaimed).toBe(false);
    expect(status.socks).toContain("socks5h");
  });

  it("preference off stays stopped without claiming Verified", async () => {
    const ports = createGatewayTorPorts({
      profileId: `gw-tor-off-${Date.now()}`,
      fetchImpl: vi.fn() as unknown as typeof fetch,
    });
    const status = await ports.refreshStatus();
    expect(status.honesty.badge).toBe("off");
    expect(status.honesty.torVerifiedClaimed).toBe(false);
  });

  it("R6n Tauri probe path maps lifecycleReady without HTTP", async () => {
    const fetchImpl = vi.fn() as unknown as typeof fetch;
    const ports = createGatewayTorPorts({
      profileId: `gw-tor-tauri-${Date.now()}`,
      fetchImpl,
      probeStatus: async () => ({
        ok: true,
        phase: "ready",
        socks: "socks5h://127.0.0.1:9050",
        detail: "Bootstrapped 100%",
      }),
    });
    ports.setPreference("on");
    const status = await ports.refreshStatus();
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(status.phase).toBe("ready");
    expect(status.honesty.badge).toBe("ready");
    expect(status.honesty.torVerifiedClaimed).toBe(false);
  });
});

