/**
 * K81 / #2160 — B3 live home L2 soak harness (remaster native ports).
 * Proves G1–G3 lab readiness · G4 native unlock false · ≠ B3 Pass invent · ≠ Soft L3 invent.
 */

import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativePrivateTrustHomePorts } from "./native-private-trust-ports";

export type B3LiveHomeL2Matrix = {
  g1SendOk: boolean;
  g2PersistInboundOk: boolean;
  g3HomeListOk: boolean;
  g4NativeUnlockProven: false;
  honestyNotB3Pass: true;
};

export type B3LiveHomeL2SoakResult = Readonly<{
  ok: boolean;
  classification: "LabReadiness" | "Blocked";
  labReadinessOk: boolean;
  /** Hard refuse: L2 memory host ≠ B3 Pass. */
  b3LiveHomePassClaimable: false;
  matrix: B3LiveHomeL2Matrix;
  detail: string;
  capturedEnvelope: string | null;
}>;

type EdgeRow = Readonly<{
  profile_id: string;
  peer_pubkey: string;
  state: string;
  trust_tier: null;
  updated_at: number;
}>;

type ThreadRow = Readonly<{
  event_id: string;
  conversation_id: string;
  sender_pubkey: string;
  recipient_pubkey: string;
  plaintext: string;
  kind: number;
  created_at: number;
  received_at: number;
  is_outgoing: boolean;
  reply_to_event_id: null;
  has_attachment: boolean;
}>;

/** Shared memory host for B3 L2/L3 lab harnesses · ≠ native unlock proof. */
export const createB3LiveHomeMemorySoakHost = (params: Readonly<{
  profileId: string;
  selfPubkey: string;
  peerPubkey: string;
}>): HostEnginePort => {
  const threads = new Map<string, ThreadRow[]>();
  const conversations = new Set<string>();
  const edges: EdgeRow[] = [
    {
      profile_id: params.profileId,
      peer_pubkey: params.peerPubkey,
      state: "trusted",
      trust_tier: null,
      updated_at: Date.now(),
    },
  ];

  return {
    invoke: async (request: EngineInvokeRequest) => {
      const method = request.method;
      if (method === "listRelationshipEdges") {
        return { ok: true, data: edges };
      }
      if (method === "upsertConversation") {
        const payload = (request.payload ?? {}) as Readonly<{ id?: string }>;
        const id = String(payload.id ?? "").trim();
        if (id) {
          conversations.add(id);
        }
        return { ok: true };
      }
      if (method === "prepareT3Outbound") {
        const payload = (request.payload ?? {}) as Readonly<{
          conversationId?: string;
          peerPubkey?: string;
          plaintext?: string;
        }>;
        const conversationId = String(payload.conversationId ?? "").trim();
        const plaintext = String(payload.plaintext ?? "");
        const clientMessageId = `cm-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        const envelope = `env-${clientMessageId}:${plaintext}`;
        const row: ThreadRow = {
          event_id: `ev-${clientMessageId}`,
          conversation_id: conversationId,
          sender_pubkey: params.selfPubkey,
          recipient_pubkey: String(payload.peerPubkey ?? conversationId),
          plaintext,
          kind: 1,
          created_at: Date.now(),
          received_at: Date.now(),
          is_outgoing: true,
          reply_to_event_id: null,
          has_attachment: false,
        };
        const list = threads.get(conversationId) ?? [];
        list.push(row);
        threads.set(conversationId, list);
        conversations.add(conversationId);
        return {
          ok: true,
          data: {
            clientMessageId,
            conversationId,
            envelope,
            status: "sending",
          },
        };
      }
      if (method === "completeT3HomeAck") {
        return { ok: true, data: null };
      }
      if (method === "enqueueOutbox" || method === "removeOutbox" || method === "bumpOutboxAttempt") {
        return { ok: true };
      }
      if (method === "persistT3Inbound") {
        const payload = (request.payload ?? {}) as Readonly<{
          conversationId?: string;
          peerPubkey?: string;
          envelope?: string;
          eventId?: string;
        }>;
        const conversationId = String(payload.conversationId ?? "").trim();
        const envelope = String(payload.envelope ?? "");
        const plaintext = envelope.includes(":")
          ? envelope.slice(envelope.indexOf(":") + 1)
          : envelope;
        const eventId = String(payload.eventId ?? `in-${Date.now()}`);
        const row: ThreadRow = {
          event_id: eventId,
          conversation_id: conversationId,
          sender_pubkey: String(payload.peerPubkey ?? ""),
          recipient_pubkey: params.selfPubkey,
          plaintext,
          kind: 1,
          created_at: Date.now(),
          received_at: Date.now(),
          is_outgoing: false,
          reply_to_event_id: null,
          has_attachment: false,
        };
        const list = threads.get(conversationId) ?? [];
        list.push(row);
        threads.set(conversationId, list);
        conversations.add(conversationId);
        return {
          ok: true,
          data: {
            eventId,
            conversationId,
            plaintext,
          },
        };
      }
      if (method === "getThread") {
        const payload = (request.payload ?? {}) as Readonly<{ conversationId?: string }>;
        return {
          ok: true,
          data: threads.get(String(payload.conversationId ?? "")) ?? [],
        };
      }
      if (method === "listConversations" || method === "getConversation") {
        return { ok: true, data: method === "listConversations" ? [] : null };
      }
      return { ok: false, errorMessage: `unexpected ${method}` };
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

export const runB3LiveHomeL2Soak = async (): Promise<B3LiveHomeL2SoakResult> => {
  const pubkeyA = "a1".repeat(32);
  const pubkeyB = "b2".repeat(32);
  const plaintext = "b3-live-home-l2-ping";

  let capturedEnvelope: string | null = null;
  const deliverA = async (row: Readonly<{
    conversationId: string;
    envelope: string;
    clientMessageId: string;
  }>) => {
    capturedEnvelope = row.envelope;
    return {
      id: `home-${row.clientMessageId}`,
      status: "accepted" as const,
      sentAtUnixMs: Date.now(),
    };
  };

  const hostA = createB3LiveHomeMemorySoakHost({
    profileId: "b3-l2-a",
    selfPubkey: pubkeyA,
    peerPubkey: pubkeyB,
  });
  const hostB = createB3LiveHomeMemorySoakHost({
    profileId: "b3-l2-b",
    selfPubkey: pubkeyB,
    peerPubkey: pubkeyA,
  });

  const portsA = createNativePrivateTrustHomePorts({
    profileId: "b3-l2-a",
    host: hostA,
    deliverHomeEnvelope: deliverA,
    initialProtocolId: "private_dc",
  });
  const portsB = createNativePrivateTrustHomePorts({
    profileId: "b3-l2-b",
    host: hostB,
    deliverHomeEnvelope: async () => ({ id: "b-unused" }),
    initialProtocolId: "private_dc",
  });

  const matrix: B3LiveHomeL2Matrix = {
    g1SendOk: false,
    g2PersistInboundOk: false,
    g3HomeListOk: false,
    g4NativeUnlockProven: false,
    honestyNotB3Pass: true,
  };

  await portsA.ensurePeerConversation?.(pubkeyB);
  await portsB.ensurePeerConversation?.(pubkeyA);

  const sent = await portsA.sendDm({
    conversationId: pubkeyB,
    body: plaintext,
    carrier: "private_dc",
  });
  matrix.g1SendOk = Boolean(sent.ok && sent.deliveryStatus === "accepted" && capturedEnvelope);

  if (capturedEnvelope && portsB.receiveInboundEnvelopes) {
    const persisted = await portsB.receiveInboundEnvelopes({
      conversationId: pubkeyA,
      peerPubkey: pubkeyA,
      envelopes: [{ envelope: capturedEnvelope }],
    });
    matrix.g2PersistInboundOk = persisted.some((row) => row.plaintext === plaintext);
  }

  const home = await portsB.listConversations();
  matrix.g3HomeListOk = home.some((row) => (
    row.id.trim().toLowerCase() === pubkeyA.trim().toLowerCase()
  ));

  const labReadinessOk = (
    matrix.g1SendOk
    && matrix.g2PersistInboundOk
    && matrix.g3HomeListOk
    && matrix.g4NativeUnlockProven === false
    && matrix.honestyNotB3Pass
  );

  return {
    ok: labReadinessOk,
    classification: labReadinessOk ? "LabReadiness" : "Blocked",
    labReadinessOk,
    b3LiveHomePassClaimable: false,
    matrix,
    capturedEnvelope,
    detail: labReadinessOk
      ? "B3 L2 LabReadiness — send→persist→home list on remaster ports · G4 native unlock owed · ≠ B3 Pass"
      : "B3 L2 incomplete — LabReadiness not met · ≠ invent B3 Pass",
  };
};
