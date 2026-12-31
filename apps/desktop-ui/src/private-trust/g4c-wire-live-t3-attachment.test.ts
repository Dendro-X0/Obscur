import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { encodeAttachmentWireV1 } from "./attachment-wire-v1";
import { createNativePrivateTrustHomePorts } from "./native-private-trust-ports";

type ThreadRow = Readonly<{
  event_id: string;
  plaintext: string;
  is_outgoing: boolean;
  received_at: number;
}>;

const createAttachmentMemoryHost = (): HostEnginePort & {
  threads: Map<string, ThreadRow[]>;
} => {
  const threads = new Map<string, ThreadRow[]>();
  return {
    threads,
    invoke: async (request: EngineInvokeRequest) => {
      if (request.engine !== "privateTrust" && request.engine !== "dm") {
        return { ok: false, errorMessage: `unexpected engine ${request.engine}` };
      }
      if (request.method === "prepareT3Outbound") {
        const payload = (request.payload ?? {}) as Readonly<{
          conversationId?: string;
          plaintext?: string;
        }>;
        const conversationId = String(payload.conversationId ?? "");
        const plaintext = String(payload.plaintext ?? "");
        const clientMessageId = `cm-${Date.now()}`;
        const row: ThreadRow = {
          event_id: `ev-${clientMessageId}`,
          plaintext,
          is_outgoing: true,
          received_at: Date.now(),
        };
        const list = threads.get(conversationId) ?? [];
        list.push(row);
        threads.set(conversationId, list);
        return {
          ok: true,
          data: {
            clientMessageId,
            conversationId,
            envelope: `env:${plaintext.slice(0, 24)}`,
            status: "sending",
          },
        };
      }
      if (request.method === "completeT3HomeAck") {
        return { ok: true, data: null };
      }
      // K59 — outbox around T3 deliver.
      if (request.method === "enqueueOutbox" || request.method === "removeOutbox") {
        return { ok: true, data: null };
      }
      if (request.method === "getThread") {
        const payload = (request.payload ?? {}) as Readonly<{ conversationId?: string }>;
        const conversationId = String(payload.conversationId ?? "");
        return { ok: true, data: threads.get(conversationId) ?? [] };
      }
      return { ok: false, errorMessage: `unexpected method ${request.method}` };
    },
    getSnapshot: async (engine, scope) => ({
      engine,
      scope,
      phase: "ready",
      revision: 1,
    }),
    subscribe: () => () => undefined,
  };
};

describe("G4c-wire live T3 attachment pointer", () => {
  it("native private_dc sends T3 pointer and listMessages restores attachment", async () => {
    const peer = "b1".repeat(32);
    const host = createAttachmentMemoryHost();
    const ports = createNativePrivateTrustHomePorts({
      profileId: "alice",
      host,
      deliverHomeEnvelope: async () => ({ id: `home-${Date.now()}` }),
      initialProtocolId: "private_dc",
    });

    const attachment = {
      quarantineItemId: "aa".repeat(32),
      fileName: "live-shot.png",
      mimeType: "image/png",
      contentAvailabilityState: "available" as const,
      byteLength: 99,
    };

    const sent = await ports.sendQuarantineAttachment!({
      conversationId: peer,
      carrier: "private_dc",
      attachment,
    });
    expect(sent.ok).toBe(true);
    expect(sent.messageId).toBeTruthy();

    const thread = await ports.listMessages(peer);
    expect(thread).toHaveLength(1);
    expect(thread[0]?.attachment?.fileName).toBe("live-shot.png");
    expect(thread[0]?.attachment?.quarantineItemId).toBe(attachment.quarantineItemId);
    expect(thread[0]?.body).toBe("Attachment: live-shot.png");

    // Host stored the marker, not display preview.
    const raw = host.threads.get(peer)?.[0]?.plaintext ?? "";
    expect(raw).toBe(encodeAttachmentWireV1(attachment));
  });

  it("remaster nostr face · private_dc att-v1 placement still lands (stranger chips hidden)", async () => {
    const peer = "c2".repeat(32);
    const host = createAttachmentMemoryHost();
    const ports = createNativePrivateTrustHomePorts({
      profileId: "alice-nostr-face",
      host,
      preferPrivateDc: false,
      initialProtocolId: "nostr",
      deliverHomeEnvelope: async () => ({ id: `home-${Date.now()}` }),
    });
    expect(ports.resolveProtocolId()).toBe("nostr");

    const attachment = {
      quarantineItemId: "dd".repeat(32),
      fileName: "stranger-att.png",
      mimeType: "image/png",
      contentAvailabilityState: "available" as const,
      byteLength: 42,
    };
    const sent = await ports.sendQuarantineAttachment!({
      conversationId: peer,
      carrier: "private_dc",
      attachment,
    });
    expect(sent.ok).toBe(true);
    expect(sent.messageId).toBeTruthy();

    const thread = await ports.listMessages(peer);
    expect(thread.some((row) => row.attachment?.fileName === "stranger-att.png")).toBe(true);
  });

  it("native matrix still refuses attachment_wire_unready", async () => {
    const ports = createNativePrivateTrustHomePorts({
      profileId: "alice",
      host: {
        invoke: async () => ({ ok: false, errorMessage: "unused" }),
        getSnapshot: async () => ({
          engine: "privateTrust" as const,
          scope: { profileId: "alice" },
          phase: "offline",
          revision: 0,
        }),
        subscribe: () => () => undefined,
      },
      deliverHomeEnvelope: async () => ({ id: "x" }),
      initialProtocolId: "matrix",
    });
    const refused = await ports.sendQuarantineAttachment!({
      conversationId: "!room:hs",
      carrier: "matrix",
      attachment: {
        quarantineItemId: "abc",
        fileName: "a.png",
        mimeType: "image/png",
        contentAvailabilityState: "available",
        byteLength: 1,
      },
    });
    expect(refused.ok).toBe(false);
    expect(refused.reasonCode).toBe("attachment_wire_unready");
  });
});
