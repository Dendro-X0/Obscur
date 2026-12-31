import { describe, expect, it, vi } from "vitest";
import {
  mapGatewayTorStatusJson,
  probeTorGatewayStatus,
  resolveTorGatewayBaseUrl,
} from "./gateway-tor-status";

describe("gateway-tor-status (R6d2)", () => {
  it("defaults base URL and maps ready only with bootstrapReady", () => {
    expect(resolveTorGatewayBaseUrl(null)).toContain("17950");
    expect(mapGatewayTorStatusJson({
      state: "ready",
      bootstrapReady: true,
      socks: "socks5h://127.0.0.1:9050",
    }).phase).toBe("ready");
    expect(mapGatewayTorStatusJson({
      state: "ready",
      bootstrapReady: false,
    }).phase).toBe("starting");
    expect(mapGatewayTorStatusJson({ state: "error" }).phase).toBe("error");
  });

  it("probes via fetchImpl", async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      json: async () => ({ state: "starting", bootstrapReady: false, detail: "warming" }),
    })) as unknown as typeof fetch;
    const result = await probeTorGatewayStatus({
      baseUrl: "http://127.0.0.1:17950",
      fetchImpl,
    });
    expect(result.phase).toBe("starting");
    expect(result.detail).toBe("warming");
  });

  it("unreachable → unavailable", async () => {
    const fetchImpl = vi.fn(async () => {
      throw new Error("ECONNREFUSED");
    }) as unknown as typeof fetch;
    const result = await probeTorGatewayStatus({ fetchImpl });
    expect(result.ok).toBe(false);
    expect(result.phase).toBe("unavailable");
    expect(result.reasonCode).toBe("unreachable");
  });
});
