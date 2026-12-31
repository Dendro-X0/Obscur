/**
 * K63 — native DrStorePorts.
 */
import { describe, expect, it, vi } from "vitest";
import type { HostEnginePort } from "@obscur/engine-contracts";
import { createNativeDrStorePorts } from "./native-dr-store-ports";

describe("createNativeDrStorePorts (K63)", () => {
  it("listMeta maps snake_case and drops session_blob", async () => {
    const invoke = vi.fn(async () => ({
      ok: true,
      data: [{
        conversation_id: "  c1  ",
        peer_pubkey: "peer1",
        updated_at: 1000,
        blob_len: 4,
        session_blob: [1, 2, 3, 4],
      }],
    }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDrStorePorts({ host, profileId: "lab" });
    const rows = await ports.listMeta();
    expect(rows).toEqual([{
      conversationId: "c1",
      peerPubkey: "peer1",
      updatedAt: 1000,
      blobLen: 4,
    }]);
    expect(JSON.stringify(rows)).not.toContain("session_blob");
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "privateTrust",
        method: "listDrSessions",
      }),
    );
  });

  it("get / upsert / delete invoke builders", async () => {
    const invoke = vi.fn(async (request: { method?: string }) => {
      if (request.method === "getDrSession") {
        return {
          ok: true,
          data: {
            conversation_id: "c1",
            peer_pubkey: "peer1",
            session_blob: [9, 8],
            updated_at: 5,
          },
        };
      }
      return { ok: true };
    });
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDrStorePorts({ host, profileId: "lab" });

    await expect(ports.get("c1")).resolves.toEqual({
      conversationId: "c1",
      peerPubkey: "peer1",
      sessionBlob: [9, 8],
      updatedAt: 5,
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "privateTrust",
        method: "getDrSession",
        payload: expect.objectContaining({ conversationId: "c1" }),
      }),
    );

    await ports.upsert({
      conversationId: "c1",
      peerPubkey: "peer1",
      sessionBlob: [1, 2, 3],
      updatedAt: 7,
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "privateTrust",
        method: "upsertDrSession",
        payload: expect.objectContaining({
          conversation_id: "c1",
          profile_id: "lab",
          session_blob: [1, 2, 3],
        }),
      }),
    );

    await ports.delete("c1");
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "privateTrust",
        method: "deleteDrSession",
        payload: expect.objectContaining({ conversationId: "c1" }),
      }),
    );
  });
});
