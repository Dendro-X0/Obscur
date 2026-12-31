import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeDmTombstonesPorts } from "./native-dm-tombstones-ports";

const createMemoryHost = (rows: ReadonlyArray<Record<string, unknown>>): HostEnginePort => ({
  invoke: async (request: EngineInvokeRequest) => {
    if (request.engine !== "dm" || request.method !== "listTombstones") {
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

describe("createNativeDmTombstonesPorts (R27)", () => {
  it("maps dm listTombstones rows", async () => {
    const ports = createNativeDmTombstonesPorts({
      host: createMemoryHost([
        { event_id: "  e1  ", deleted_at: 10, deleted_by: "self" },
        { event_id: "" },
      ]),
      profileId: "p1",
    });
    await expect(ports.list()).resolves.toEqual([
      { eventId: "e1", deletedAt: 10, deletedBy: "self" },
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
    const ports = createNativeDmTombstonesPorts({ host, profileId: "p1" });
    await expect(ports.list()).rejects.toThrow(/invalid_scope/);
  });
});
