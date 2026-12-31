/**
 * K65 — native TransportStorePorts.
 */
import { describe, expect, it, vi } from "vitest";
import type { HostEnginePort } from "@obscur/engine-contracts";
import { createNativeTransportStorePorts } from "./native-transport-store-ports";

describe("createNativeTransportStorePorts (K65)", () => {
  it("listConfiguredRelayUrls + listRelayCheckpoints map wire", async () => {
    const invoke = vi.fn(async (request: { method?: string }) => {
      if (request.method === "listConfiguredRelayUrls") {
        return { ok: true, data: ["  wss://a.example  ", "", "wss://b.example"] };
      }
      if (request.method === "listRelayCheckpoints") {
        return {
          ok: true,
          data: [{ relay_url: "wss://a.example", last_event_at: 42 }],
        };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeTransportStorePorts({ host, profileId: "lab" });

    await expect(ports.listConfiguredRelayUrls()).resolves.toEqual([
      "wss://a.example",
      "wss://b.example",
    ]);
    await expect(ports.listRelayCheckpoints()).resolves.toEqual([{
      relayUrl: "wss://a.example",
      lastEventAt: 42,
    }]);
  });

  it("upsertRelayCheckpoint + publishRelayEvent invoke builders", async () => {
    const invoke = vi.fn(async (request: { method?: string }) => {
      if (request.method === "publishRelayEvent") {
        return {
          ok: true,
          data: {
            success: true,
            successCount: 1,
            totalRelays: 1,
            quorumRequired: 1,
            metQuorum: true,
            results: [{ relayUrl: "wss://a.example", success: true }],
            failures: [],
            carrier: "nostr",
          },
        };
      }
      return { ok: true };
    });
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeTransportStorePorts({ host, profileId: "lab" });

    await ports.upsertRelayCheckpoint({
      relayUrl: "wss://a.example",
      lastEventAt: 9,
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "transport",
        method: "upsertRelayCheckpoint",
        payload: expect.objectContaining({
          profile_id: "lab",
          relay_url: "wss://a.example",
          last_event_at: 9,
        }),
      }),
    );

    await expect(ports.publishRelayEvent({
      relayUrls: ["wss://a.example"],
      payload: "evt",
      carrier: "nostr",
    })).resolves.toEqual(expect.objectContaining({
      success: true,
      successCount: 1,
      metQuorum: true,
      carrier: "nostr",
    }));
  });
});
