/**
 * K63 — DrSessionMeta adapter over DrStore.
 */
import { describe, expect, it, vi } from "vitest";
import { createDrSessionMetaPortsFromDrStore } from "./dr-session-meta-from-dr-store";

describe("createDrSessionMetaPortsFromDrStore (K63)", () => {
  it("listMeta maps DrStore meta rows", async () => {
    const listMeta = vi.fn(async () => [{
      conversationId: "c1",
      peerPubkey: "peer1",
      updatedAt: 10,
      blobLen: 3,
    }]);
    const ports = createDrSessionMetaPortsFromDrStore({ listMeta });
    await expect(ports.listMeta()).resolves.toEqual([{
      conversationId: "c1",
      peerPubkey: "peer1",
      updatedAt: 10,
      blobLen: 3,
    }]);
    expect(listMeta).toHaveBeenCalledOnce();
  });
});
