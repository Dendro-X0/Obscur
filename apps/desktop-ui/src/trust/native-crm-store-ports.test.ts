/**
 * K61 — native CrmStorePorts.
 */
import { describe, expect, it, vi } from "vitest";
import type { HostEnginePort } from "@obscur/engine-contracts";
import { createNativeCrmStorePorts } from "./native-crm-store-ports";

describe("createNativeCrmStorePorts (K61)", () => {
  it("listEdges maps snake_case wire", async () => {
    const invoke = vi.fn(async () => ({
      ok: true,
      data: [{
        peer_pubkey: "aa".repeat(32),
        state: "trusted",
        trust_tier: "soft",
        updated_at: 42,
      }],
    }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeCrmStorePorts({ host, profileId: "lab" });
    await expect(ports.listEdges()).resolves.toEqual([{
      peerPubkey: "aa".repeat(32),
      state: "trusted",
      trustTier: "soft",
      updatedAtUnixMs: 42,
    }]);
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "privateTrust",
        method: "listRelationshipEdges",
      }),
    );
  });

  it("upsertEdge invokes builder", async () => {
    const invoke = vi.fn(async () => ({ ok: true }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeCrmStorePorts({ host, profileId: "lab" });
    await ports.upsertEdge({
      peerPubkey: "bb".repeat(32),
      state: "pending",
      trustTier: null,
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "privateTrust",
        method: "upsertRelationshipEdge",
        payload: expect.objectContaining({
          peerPubkey: "bb".repeat(32),
          state: "pending",
        }),
      }),
    );
  });
});
