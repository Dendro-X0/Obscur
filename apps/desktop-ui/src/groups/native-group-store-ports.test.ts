/**
 * K62 — native GroupStorePorts.
 */
import { describe, expect, it, vi } from "vitest";
import type { HostEnginePort } from "@obscur/engine-contracts";
import { createNativeGroupStorePorts } from "./native-group-store-ports";

describe("createNativeGroupStorePorts (K62)", () => {
  it("listGroups maps snake_case wire", async () => {
    const invoke = vi.fn(async () => ({
      ok: true,
      data: [{
        id: "g1",
        name: "Alpha",
        kind: "private_trust",
        relay_url: "wss://relay.example",
        joined_at: 42,
      }],
    }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeGroupStorePorts({ host, profileId: "lab" });
    await expect(ports.listGroups()).resolves.toEqual([{
      id: "g1",
      name: "Alpha",
      kind: "private_trust",
      relayUrl: "wss://relay.example",
      joinedAtUnixMs: 42,
    }]);
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "workspace",
        method: "listGroups",
      }),
    );
  });

  it("upsertGroup / insertGroupMessage / insertGroupTombstone invoke builders", async () => {
    const invoke = vi.fn(async () => ({ ok: true }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeGroupStorePorts({ host, profileId: "lab" });

    await ports.upsertGroup({
      id: "g1",
      name: "Alpha",
      kind: "private_trust",
      relayUrl: "",
      joinedAtUnixMs: 1,
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "workspace",
        method: "upsertGroup",
        payload: expect.objectContaining({
          id: "g1",
          profile_id: "lab",
          name: "Alpha",
        }),
      }),
    );

    await ports.insertGroupMessage({
      eventId: "e1",
      groupId: "g1",
      senderPubkey: "lab",
      plaintext: "hi",
      createdAtUnixMs: 2,
      receivedAtUnixMs: 2,
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "workspace",
        method: "insertGroupMessage",
        payload: expect.objectContaining({
          event_id: "e1",
          group_id: "g1",
        }),
      }),
    );

    await ports.insertGroupTombstone({
      eventId: "e1",
      deletedAtUnixMs: 3,
      deletedBy: "lab",
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "workspace",
        method: "insertGroupTombstone",
        payload: expect.objectContaining({
          event_id: "e1",
          deleted_at: 3,
        }),
      }),
    );
  });

  it("listGroupMessages maps snake_case wire", async () => {
    const invoke = vi.fn(async () => ({
      ok: true,
      data: [{
        event_id: "e1",
        group_id: "g1",
        sender_pubkey: "spk",
        plaintext: "hello",
        created_at: 10,
        received_at: 11,
      }],
    }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeGroupStorePorts({ host, profileId: "lab" });
    await expect(ports.listGroupMessages({ groupId: "g1", limit: 50 })).resolves.toEqual([{
      eventId: "e1",
      groupId: "g1",
      senderPubkey: "spk",
      plaintext: "hello",
      createdAtUnixMs: 10,
      receivedAtUnixMs: 11,
    }]);
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "workspace",
        method: "listGroupMessages",
        payload: expect.objectContaining({ groupId: "g1", limit: 50 }),
      }),
    );
  });
});
