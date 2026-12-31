import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeDrSessionMetaPorts } from "./native-dr-session-meta-ports";

const createMemoryHost = (rows: ReadonlyArray<Record<string, unknown>>): HostEnginePort => ({
  invoke: async (request: EngineInvokeRequest) => {
    if (request.engine !== "privateTrust" || request.method !== "listDrSessions") {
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

describe("createNativeDrSessionMetaPorts (R29)", () => {
  it("maps privateTrust listDrSessions meta and drops session_blob", async () => {
    const ports = createNativeDrSessionMetaPorts({
      host: createMemoryHost([
        {
          conversation_id: "  c1  ",
          peer_pubkey: "peer1",
          updated_at: 1000,
          blob_len: 4,
          session_blob: [1, 2, 3, 4],
        },
        { conversation_id: "" },
      ]),
      profileId: "p1",
    });
    const rows = await ports.listMeta();
    expect(rows).toEqual([
      {
        conversationId: "c1",
        peerPubkey: "peer1",
        updatedAt: 1000,
        blobLen: 4,
      },
    ]);
    expect(JSON.stringify(rows)).not.toContain("session_blob");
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
    const ports = createNativeDrSessionMetaPorts({ host, profileId: "p1" });
    await expect(ports.listMeta()).rejects.toThrow(/invalid_scope/);
  });
});
