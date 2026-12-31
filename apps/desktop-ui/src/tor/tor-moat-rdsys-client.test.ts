import { describe, expect, it, vi } from "vitest";
import {
  createGatewayMoatMeekFetch,
  MOAT_RDSYS_DEFAULTS_URL,
  MOAT_RDSYS_SETTINGS_URL,
  parseMoatRdsysResponse,
  pickMoatBridgeLines,
  requestMoatRdsysBridges,
} from "./tor-moat-rdsys-client";

const sampleDefaults = {
  settings: [
    {
      bridges: {
        type: "obfs4",
        source: "builtin",
        bridge_strings: ["obfs4 1.1.1.1:443 AAAA cert=x iat-mode=0"],
      },
    },
    {
      bridges: {
        type: "obfs4",
        source: "bridgedb",
        bridge_strings: ["obfs4 2.2.2.2:443 BBBB cert=y iat-mode=0"],
      },
    },
  ],
};

describe("tor-moat-rdsys-client (R6l4 / R6l5)", () => {
  it("picks bridgedb lines over builtin · never invents", () => {
    const lines = pickMoatBridgeLines(sampleDefaults.settings);
    expect(lines).toEqual(["Bridge obfs4 2.2.2.2:443 BBBB cert=y iat-mode=0"]);
  });

  it("parses defaults response into tb_import config", () => {
    const parsed = parseMoatRdsysResponse(sampleDefaults, "defaults", "clearnet");
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) {
      return;
    }
    expect(parsed.channel).toBe("clearnet");
    expect(parsed.config.source).toBe("tb_import");
    expect(parsed.config.useBridges).toBe(true);
    expect(parsed.honesty).toContain("moatClaimable true");
    expect(parsed.honesty).toContain("≠ Moat Pass");
  });

  it("settings empty falls back to defaults via fetch", async () => {
    const fetchImpl = vi.fn(async (url: string) => {
      if (url === MOAT_RDSYS_SETTINGS_URL) {
        return new Response(JSON.stringify({ settings: [], country: "us" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url === MOAT_RDSYS_DEFAULTS_URL) {
        return new Response(JSON.stringify(sampleDefaults), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response("missing", { status: 404 });
    });
    const result = await requestMoatRdsysBridges({ fetchImpl });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.endpoint).toBe("defaults");
    expect(result.channel).toBe("clearnet");
    expect(result.config.lines[0]).toContain("2.2.2.2");
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it("network failure does not invent bridge lines", async () => {
    const fetchImpl = vi.fn(async () => {
      throw new Error("offline");
    });
    const result = await requestMoatRdsysBridges({ fetchImpl });
    expect(result.ok).toBe(false);
    if (result.ok) {
      return;
    }
    expect(result.honesty).toContain("≠ Moat Pass");
    expect(result.honesty).toContain("Tor Browser");
  });

  it("gateway meek fetch posts to /v1/moat/http", async () => {
    const gatewayFetch = vi.fn(async () => (
      new Response(JSON.stringify({
        status: 200,
        bodyText: JSON.stringify(sampleDefaults),
        channel: "meek_lite",
      }), { status: 200 })
    ));
    const meekFetch = createGatewayMoatMeekFetch({
      gatewayBaseUrl: "http://127.0.0.1:17950",
      fetchImpl: gatewayFetch,
    });
    const result = await requestMoatRdsysBridges({
      fetchImpl: meekFetch,
    });
    // When fetchImpl is provided, channel label is clearnet path wrapper —
    // use createGatewayMoatMeekFetch + requestVia meek by omitting fetchImpl.
    expect(gatewayFetch).toHaveBeenCalled();
    const firstUrl = String(gatewayFetch.mock.calls[0]?.[0] ?? "");
    expect(firstUrl).toContain("/v1/moat/http");
    expect(result.ok).toBe(true);
  });

  it("prefers gateway meek channel when gateway succeeds", async () => {
    const gatewayFetch = vi.fn(async (url: string) => {
      expect(String(url)).toContain("/v1/moat/http");
      return new Response(JSON.stringify({
        status: 200,
        bodyText: JSON.stringify(sampleDefaults),
        channel: "meek_lite",
      }), { status: 200 });
    });
    const result = await requestMoatRdsysBridges({
      gatewayBaseUrl: "http://127.0.0.1:17950",
      gatewayFetchImpl: gatewayFetch,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.channel).toBe("meek_lite");
    expect(result.honesty).toContain("meek_lite");
    expect(gatewayFetch).toHaveBeenCalled();
  });
});
