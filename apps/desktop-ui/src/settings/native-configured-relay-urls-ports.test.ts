import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeConfiguredRelayUrlsPorts } from "./native-configured-relay-urls-ports";

const createMemoryHost = (urls: ReadonlyArray<unknown>): HostEnginePort => ({
  invoke: async (request: EngineInvokeRequest) => {
    if (request.engine !== "transport" || request.method !== "listConfiguredRelayUrls") {
      return { ok: false, errorMessage: `unexpected ${request.engine}.${request.method}` };
    }
    return { ok: true, data: urls };
  },
  getSnapshot: async (engine, scope) => ({
    engine,
    scope,
    phase: "ready",
    revision: 1,
  }),
  subscribe: () => () => undefined,
});

describe("createNativeConfiguredRelayUrlsPorts (R21)", () => {
  it("maps transport listConfiguredRelayUrls rows", async () => {
    const ports = createNativeConfiguredRelayUrlsPorts({
      host: createMemoryHost(["  wss://a.example  ", "", 42, "wss://b.example"]),
      profileId: "p1",
    });
    await expect(ports.listConfigured()).resolves.toEqual([
      "wss://a.example",
      "wss://b.example",
    ]);
  });

  it("throws on host error", async () => {
    const host: HostEnginePort = {
      invoke: async () => ({ ok: false, errorCode: "invalid_scope" }),
      getSnapshot: async (engine, scope) => ({
        engine,
        scope,
        phase: "ready",
        revision: 1,
      }),
      subscribe: () => () => undefined,
    };
    const ports = createNativeConfiguredRelayUrlsPorts({ host, profileId: "p1" });
    await expect(ports.listConfigured()).rejects.toThrow(/invalid_scope/);
  });
});
