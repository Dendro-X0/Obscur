import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeRelayCheckpointsPorts } from "./native-relay-checkpoints-ports";

const createMemoryHost = (rows: ReadonlyArray<Record<string, unknown>>): HostEnginePort => ({
  invoke: async (request: EngineInvokeRequest) => {
    if (request.engine !== "transport" || request.method !== "listRelayCheckpoints") {
      return { ok: false, errorMessage: `unexpected ${request.engine}.${request.method}` };
    }
    return { ok: true, data: rows };
  },
  getSnapshot: async (engine, scope) => ({
    engine,
    scope,
    phase: "ready",
    revision: 1,
  }),
  subscribe: () => () => undefined,
});

describe("createNativeRelayCheckpointsPorts (R22)", () => {
  it("maps transport listRelayCheckpoints rows", async () => {
    const ports = createNativeRelayCheckpointsPorts({
      host: createMemoryHost([
        { relay_url: "  wss://a.example  ", last_event_at: 100 },
        { relay_url: "", last_event_at: 1 },
        { relay_url: "wss://b.example" },
      ]),
      profileId: "p1",
    });
    await expect(ports.listCheckpoints()).resolves.toEqual([
      { relayUrl: "wss://a.example", lastEventAt: 100 },
      { relayUrl: "wss://b.example", lastEventAt: 0 },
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
    const ports = createNativeRelayCheckpointsPorts({ host, profileId: "p1" });
    await expect(ports.listCheckpoints()).rejects.toThrow(/invalid_scope/);
  });
});
