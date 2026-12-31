import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeMessageSearchPorts } from "./native-message-search-ports";

const createMemoryHost = (rows: ReadonlyArray<Record<string, unknown>>): HostEnginePort => ({
  invoke: async (request: EngineInvokeRequest) => {
    if (request.engine !== "persistence" || request.method !== "searchMessages") {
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

describe("createNativeMessageSearchPorts (R25)", () => {
  it("maps persistence searchMessages rows", async () => {
    const ports = createNativeMessageSearchPorts({
      host: createMemoryHost([
        {
          source: "dm",
          event_id: "  e1  ",
          scope_id: "dm:a:b",
          sender_pubkey: "aaa",
          plaintext: "hello",
          created_at: 10,
          rank: 0.1,
        },
        { event_id: "" },
      ]),
      profileId: "p1",
    });
    await expect(ports.search("hello")).resolves.toEqual([
      {
        source: "dm",
        eventId: "e1",
        scopeId: "dm:a:b",
        senderPubkey: "aaa",
        plaintext: "hello",
        createdAt: 10,
        rank: 0.1,
      },
    ]);
  });

  it("returns empty for blank query without invoke", async () => {
    let invoked = false;
    const host: HostEnginePort = {
      invoke: async () => {
        invoked = true;
        return { ok: true, data: [] };
      },
      getSnapshot: async (engine, scope) => ({
        engine,
        scope,
        phase: "ready",
        revision: 1,
      }),
      subscribe: () => () => undefined,
    };
    const ports = createNativeMessageSearchPorts({ host, profileId: "p1" });
    await expect(ports.search("  ")).resolves.toEqual([]);
    expect(invoked).toBe(false);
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
    const ports = createNativeMessageSearchPorts({ host, profileId: "p1" });
    await expect(ports.search("x")).rejects.toThrow(/invalid_scope/);
  });
});
