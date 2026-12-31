/**
 * K64 — native PersistenceStorePorts.
 */
import { describe, expect, it, vi } from "vitest";
import type { HostEnginePort } from "@obscur/engine-contracts";
import { createNativePersistenceStorePorts } from "./native-persistence-store-ports";

describe("createNativePersistenceStorePorts (K64)", () => {
  it("searchMessages maps snake_case wire", async () => {
    const invoke = vi.fn(async () => ({
      ok: true,
      data: [{
        source: "dm",
        event_id: "e1",
        scope_id: "dm:a:b",
        sender_pubkey: "spk",
        plaintext: "hello",
        created_at: 10,
        rank: 1,
      }],
    }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativePersistenceStorePorts({ host, profileId: "lab" });
    await expect(ports.searchMessages({ query: "hello", limit: 20 })).resolves.toEqual([{
      source: "dm",
      eventId: "e1",
      scopeId: "dm:a:b",
      senderPubkey: "spk",
      plaintext: "hello",
      createdAt: 10,
      rank: 1,
    }]);
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "persistence",
        method: "searchMessages",
      }),
    );
  });

  it("vault / call / wipe invoke builders", async () => {
    const invoke = vi.fn(async (request: { method?: string }) => {
      if (request.method === "listVaultMediaIndex") {
        return {
          ok: true,
          data: [{
            remote_url: "cas:abc",
            file_name: "a.bin",
            content_type: "application/octet-stream",
            size_bytes: 3,
            saved_at_unix_ms: 9,
            relative_path: "profiles/lab/q/a.bin",
          }],
        };
      }
      if (request.method === "listCallRecords") {
        return {
          ok: true,
          data: [{
            call_id: "c1",
            peer_pubkey: "peer",
            initiated_by: "self",
            status: "ended",
            started_at: 1,
            ended_at: 2,
            duration_ms: 1,
          }],
        };
      }
      if (request.method === "wipeProfileLocalData") {
        return {
          ok: true,
          data: {
            profile_id: "lab",
            rows_deleted: 4,
            profile_row_deleted: false,
          },
        };
      }
      return { ok: true };
    });
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativePersistenceStorePorts({ host, profileId: "lab" });

    await expect(ports.listVaultMediaIndex()).resolves.toEqual([{
      remoteUrl: "cas:abc",
      fileName: "a.bin",
      contentType: "application/octet-stream",
      sizeBytes: 3,
      savedAtUnixMs: 9,
      relativePath: "profiles/lab/q/a.bin",
    }]);

    await ports.upsertVaultMediaIndex({
      remoteUrl: "cas:abc",
      fileName: "a.bin",
      contentType: "application/octet-stream",
      sizeBytes: 3,
      relativePath: "profiles/lab/q/a.bin",
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "upsertVaultMediaIndex" }),
    );

    await ports.deleteVaultMediaIndex("cas:abc");
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "deleteVaultMediaIndex" }),
    );

    await ports.deleteAllVaultMediaIndex();
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "deleteAllVaultMediaIndex" }),
    );

    await expect(ports.listCallRecords()).resolves.toEqual([{
      callId: "c1",
      peerPubkey: "peer",
      initiatedBy: "self",
      status: "ended",
      startedAt: 1,
      endedAt: 2,
      durationMs: 1,
    }]);

    await ports.upsertCallRecord({
      callId: "c1",
      peerPubkey: "peer",
      initiatedBy: "self",
      status: "ended",
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "upsertCallRecord" }),
    );

    await expect(ports.wipeProfileLocalData()).resolves.toEqual({
      profileId: "lab",
      rowsDeleted: 4,
      profileRowDeleted: false,
    });
  });
});
