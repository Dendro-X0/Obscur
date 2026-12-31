import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeCallRecordsPorts } from "./native-call-records-ports";

const createMemoryHost = (rows: ReadonlyArray<Record<string, unknown>>): HostEnginePort => ({
  invoke: async (request: EngineInvokeRequest) => {
    if (request.engine !== "persistence" || request.method !== "listCallRecords") {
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

describe("createNativeCallRecordsPorts (R24)", () => {
  it("maps persistence listCallRecords rows", async () => {
    const ports = createNativeCallRecordsPorts({
      host: createMemoryHost([
        {
          call_id: "  c1  ",
          peer_pubkey: "peer-aaa",
          initiated_by: "self",
          status: "ended",
          started_at: 10,
          ended_at: 20,
          duration_ms: 1000,
        },
        { call_id: "" },
        {
          call_id: "c2",
          peer_pubkey: "peer-bbb",
        },
      ]),
      profileId: "p1",
    });
    await expect(ports.listRecords()).resolves.toEqual([
      {
        callId: "c1",
        peerPubkey: "peer-aaa",
        initiatedBy: "self",
        status: "ended",
        startedAt: 10,
        endedAt: 20,
        durationMs: 1000,
      },
      {
        callId: "c2",
        peerPubkey: "peer-bbb",
        initiatedBy: "",
        status: "",
        startedAt: null,
        endedAt: null,
        durationMs: null,
      },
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
    const ports = createNativeCallRecordsPorts({ host, profileId: "p1" });
    await expect(ports.listRecords()).rejects.toThrow(/invalid_scope/);
  });
});
