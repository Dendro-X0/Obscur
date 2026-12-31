/**
 * G4c-wire live soak — T3 quarantine pointer self-send (memory host).
 * ≠ peer blob CAS Pass · ≠ Matrix mxc.
 */

import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativePrivateTrustHomePorts } from "./native-private-trust-ports";

export type G4cWireLiveMatrix = {
  privateDcSendOk: boolean;
  reloadSeesAttachment: boolean;
  matrixStillRefused: boolean;
  honestyNotPeerBlob: true;
};

export type G4cWireLiveSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked";
  liveWireSelfSendClaimable: boolean;
  g4WireSelfSendPass: boolean;
  peerBlobCasClaimable: false;
  matrix: G4cWireLiveMatrix;
  detail: string;
}>;

type ThreadRow = Readonly<{
  event_id: string;
  plaintext: string;
  is_outgoing: boolean;
  received_at: number;
}>;

const createSoakHost = (): HostEnginePort => {
  const threads = new Map<string, ThreadRow[]>();
  return {
    invoke: async (request: EngineInvokeRequest) => {
      if (request.method === "prepareT3Outbound") {
        const payload = (request.payload ?? {}) as Readonly<{
          conversationId?: string;
          plaintext?: string;
        }>;
        const conversationId = String(payload.conversationId ?? "");
        const plaintext = String(payload.plaintext ?? "");
        const clientMessageId = `cm-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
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
            envelope: `env-${clientMessageId}`,
            status: "sending",
          },
        };
      }
      if (request.method === "completeT3HomeAck") {
        return { ok: true, data: null };
      }
      if (request.method === "getThread") {
        const payload = (request.payload ?? {}) as Readonly<{ conversationId?: string }>;
        return { ok: true, data: threads.get(String(payload.conversationId ?? "")) ?? [] };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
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

export const runG4cWireLiveSoak = async (): Promise<G4cWireLiveSoakResult> => {
  const matrix: G4cWireLiveMatrix = {
    privateDcSendOk: false,
    reloadSeesAttachment: false,
    matrixStillRefused: false,
    honestyNotPeerBlob: true,
  };

  const peer = "c1".repeat(32);
  const host = createSoakHost();
  const ports = createNativePrivateTrustHomePorts({
    profileId: "g4c-wire-live",
    host,
    deliverHomeEnvelope: async () => ({ id: `home-${Date.now()}` }),
    initialProtocolId: "private_dc",
  });

  const attachment = {
    quarantineItemId: "bb".repeat(32),
    fileName: "soak.png",
    mimeType: "image/png",
    contentAvailabilityState: "available" as const,
    byteLength: 16,
  };

  const sent = await ports.sendQuarantineAttachment!({
    conversationId: peer,
    carrier: "private_dc",
    attachment,
  });
  matrix.privateDcSendOk = Boolean(sent.ok && sent.messageId);

  const thread = await ports.listMessages(peer);
  matrix.reloadSeesAttachment = Boolean(
    thread.some((row) => (
      row.attachment?.fileName === "soak.png"
      && row.attachment.quarantineItemId === attachment.quarantineItemId
    )),
  );

  ports.setProtocolId("matrix");
  const matrixRefuse = await ports.sendQuarantineAttachment!({
    conversationId: "!r:hs",
    carrier: "matrix",
    attachment,
  });
  matrix.matrixStillRefused = (
    matrixRefuse.ok === false
    && matrixRefuse.reasonCode === "attachment_wire_unready"
  );

  const liveWireSelfSendClaimable = (
    matrix.privateDcSendOk
    && matrix.reloadSeesAttachment
    && matrix.matrixStillRefused
    && matrix.honestyNotPeerBlob
  );

  return {
    ok: liveWireSelfSendClaimable,
    classification: liveWireSelfSendClaimable ? "Pass" : "Blocked",
    liveWireSelfSendClaimable,
    g4WireSelfSendPass: liveWireSelfSendClaimable,
    peerBlobCasClaimable: false,
    matrix,
    detail: liveWireSelfSendClaimable
      ? "G4c-wire live Pass — T3 quarantine pointer self-send · peer blob CAS not claimable"
      : "G4c-wire live matrix incomplete · Pass not claimed",
  };
};
