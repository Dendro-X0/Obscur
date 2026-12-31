import { describe, expect, it, vi } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { sendPrivateDcHomeEnvelope } from "@obscur/private-trust-engine";
import {
  clearVitePrivateDcSession,
  createViteHomeEnvelopeDeliver,
  readVitePrivateDcSession,
  writeVitePrivateDcSession,
} from "./vite-private-dc-session";

describe("Cut 4.4 vite private-dc session", () => {
  it("reads session from env override", () => {
    const session = readVitePrivateDcSession("lab", {
      baseUrl: "http://127.0.0.1:8787/",
      bearerToken: "tok",
    });
    expect(session).toEqual({
      baseUrl: "http://127.0.0.1:8787",
      bearerToken: "tok",
    });
  });

  it("fail-closes deliver when session missing", async () => {
    const deliver = createViteHomeEnvelopeDeliver({
      profileId: `missing-${Date.now()}`,
    });
    await expect(deliver({
      conversationId: "peer",
      envelope: "e",
      clientMessageId: "c",
    })).rejects.toThrow(/session missing/i);
  });

  it("writes and clears private home session (Cut 11.3)", () => {
    const profileId = `home-${Date.now()}`;
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });
    const saved = writeVitePrivateDcSession(profileId, {
      baseUrl: "http://127.0.0.1:8791/",
      bearerToken: " tok ",
    });
    expect(saved.baseUrl).toBe("http://127.0.0.1:8791");
    expect(saved.bearerToken).toBe("tok");
    expect(readVitePrivateDcSession(profileId, {})).toEqual(saved);
    clearVitePrivateDcSession(profileId);
    expect(readVitePrivateDcSession(profileId, {})).toBeNull();
  });

  it("package home client returns accepted ACK for Vite deliver shape", async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      status: 200,
      statusText: "OK",
      text: async () => JSON.stringify({
        id: "home-ack",
        status: "accepted",
        sentAtUnixMs: 7,
      }),
    })) as unknown as typeof fetch;

    const ack = await sendPrivateDcHomeEnvelope(
      { baseUrl: "http://127.0.0.1:8787" },
      {
        conversationId: "peer",
        envelope: "sealed",
        clientMessageId: "c1",
      },
      fetchImpl,
    );
    expect(ack.id).toBe("home-ack");
    expect(ack.status).toBe("accepted");
  });

  it("K5e/K67 prefers TransportStore publish when host is provided", async () => {
    const profileId = `host-${Date.now()}`;
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });
    writeVitePrivateDcSession(profileId, {
      baseUrl: "http://127.0.0.1:8791",
      bearerToken: "tok",
    });
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      expect(request.method).toBe("publishRelayEvent");
      const payload = request.payload as Record<string, unknown>;
      expect(payload.carrier).toBe("private_dc");
      expect(payload.bearerToken).toBe("tok");
      expect(payload.relayUrls).toEqual(["http://127.0.0.1:8791"]);
      return {
        ok: true,
        data: {
          success: true,
          successCount: 1,
          totalRelays: 1,
          quorumRequired: 1,
          metQuorum: true,
          results: [{ relayUrl: "http://127.0.0.1:8791", success: true }],
          failures: [],
          correlationId: "home-host-1",
          carrier: "private_dc",
        },
      };
    });
    const host: HostEnginePort = {
      invoke: async (request) => invoke(request),
      getSnapshot: async (engine, scope) => ({
        engine,
        scope,
        phase: "ready",
        revision: 1,
      }),
      subscribe: () => () => undefined,
    };
    const deliver = createViteHomeEnvelopeDeliver({ profileId, host });
    const ack = await deliver({
      conversationId: "peer",
      envelope: "sealed",
      clientMessageId: "c1",
    });
    expect(ack.id).toBe("home-host-1");
    expect(invoke).toHaveBeenCalledOnce();
  });

  it("K67 accepts injected TransportStore publish without host builders", async () => {
    const profileId = `store-${Date.now()}`;
    const mem = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => mem.get(key) ?? null,
        setItem: (key: string, value: string) => {
          mem.set(key, value);
        },
        removeItem: (key: string) => {
          mem.delete(key);
        },
      },
    });
    writeVitePrivateDcSession(profileId, {
      baseUrl: "http://127.0.0.1:8791",
      bearerToken: "tok",
    });
    const publishRelayEvent = vi.fn(async (params) => {
      expect(params.carrier).toBe("private_dc");
      expect(params.bearerToken).toBe("tok");
      return {
        success: true,
        successCount: 1,
        totalRelays: 1,
        quorumRequired: 1,
        metQuorum: true,
        results: [],
        failures: [],
        correlationId: "home-store-1",
        carrier: "private_dc" as const,
      };
    });
    const deliver = createViteHomeEnvelopeDeliver({
      profileId,
      transportStore: { publishRelayEvent },
    });
    const ack = await deliver({
      conversationId: "peer",
      envelope: "sealed",
      clientMessageId: "c1",
    });
    expect(ack.id).toBe("home-store-1");
    expect(publishRelayEvent).toHaveBeenCalledOnce();
  });
});

