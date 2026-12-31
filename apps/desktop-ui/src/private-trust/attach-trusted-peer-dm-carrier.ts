/**
 * Attach same-origin DM carrier to Private Trust home ports.
 * Publish only when CRM edge is trusted|muted · stranger ingest refuses CRM invent.
 * Soft L3 / delivered invent false · ≠ Nostr auto-contact.
 */

import {
  isTrustedContactForDial,
  normalizePeerPubkey,
  type TrustEdgeState,
  type TrustPorts,
} from "../trust/ports";
import { encodeAttachmentWireV1 } from "./attachment-wire-v1";
import type { DmCarrierPort } from "./broadcast-channel-dm-carrier";
import type { DmCarrierMessage } from "./dm-carrier-codec";
import { isTrustCrmCarrierBody } from "./dm-carrier-trust-crm";
import { encodeDeleteWireV1 } from "./delete-wire-v1";
import { encodeEditWireV1 } from "./edit-wire-v1";
import { classifyInboundDmCarrier } from "./ingest-trusted-peer-dm";
import type { PrivateTrustHomePorts } from "./ports";

export type AttachTrustedPeerDmCarrierParams = Readonly<{
  ports: PrivateTrustHomePorts;
  carrier: DmCarrierPort | null | undefined;
  /** Static self pubkey · or resolve lazily (AuthDoor may mint identity after module boot). */
  selfPeerId?: string;
  resolveSelfPeerId?: () => string | null | undefined;
  /** Sync lookup for publish gate (caller may cache). */
  resolvePeerTrustState: (peerId: string) => TrustEdgeState | null | undefined | Promise<TrustEdgeState | null | undefined>;
}>;

const publishTrustedPrivateDc = async (params: Readonly<{
  carrier: DmCarrierPort;
  resolveSelf: () => string;
  resolvePeerTrustState: AttachTrustedPeerDmCarrierParams["resolvePeerTrustState"];
  conversationId: string;
  body: string;
  messageId?: string;
  idPrefix: string;
}>): Promise<"published" | "skipped"> => {
  const selfPeerId = params.resolveSelf();
  if (!selfPeerId) {
    return "skipped";
  }
  const toPeerId = normalizePeerPubkey(params.conversationId);
  if (!toPeerId || toPeerId === selfPeerId) {
    return "skipped";
  }
  const trustState = await params.resolvePeerTrustState(toPeerId);
  if (!isTrustedContactForDial(trustState)) {
    // Local append may have succeeded · honesty: not published to peer.
    return "skipped";
  }
  const clientMessageId = params.messageId?.trim()
    || `${params.idPrefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  try {
    // Parity with CRM deliverHomeEnvelope — wait for Tauri listen/emit before publish.
    if (params.carrier.whenReady) {
      const ready = await params.carrier.whenReady(2_500);
      if (!ready) {
        return "skipped";
      }
    }
    await Promise.resolve(params.carrier.publish({
      fromPeerId: selfPeerId,
      toPeerId,
      body: params.body,
      clientMessageId,
      sentAtUnixMs: Date.now(),
    }));
  } catch {
    // best-effort · home/local already accepted · cross-window may still miss
    return "skipped";
  }
  return "published";
};

/**
 * Wrap sendDm + sendQuarantineAttachment + editLocalMessage + deleteLocalMessage:
 * local/home first, then carrier publish when trusted.
 * Edit/delete use obscur-edit-v1 / obscur-del-v1 · ≠ Continuity Pass invent.
 * Mutual trusted publish → deliveryStatus "accepted" (home/carrier accepted ≠ delivered).
 * Publish skipped (not mutual / no self / carrier throw) → "pending" (device-local only).
 */
export const attachTrustedPeerDmCarrier = (
  params: AttachTrustedPeerDmCarrierParams,
): PrivateTrustHomePorts => {
  const { ports, carrier } = params;
  if (!carrier) {
    return ports;
  }

  const resolveSelf = (): string => {
    const fromResolver = params.resolveSelfPeerId?.();
    return normalizePeerPubkey(fromResolver ?? params.selfPeerId ?? "");
  };

  const baseSendAttachment = ports.sendQuarantineAttachment;
  const baseEdit = ports.editLocalMessage;
  const baseDelete = ports.deleteLocalMessage;

  // Build in one literal — Readonly ports forbid later property assigns.
  const wrapped: PrivateTrustHomePorts = {
    ...ports,
    sendDm: async ({ conversationId, body, carrier: protocol }) => {
      const result = await ports.sendDm({ conversationId, body, carrier: protocol });
      if (!result.ok) {
        return result;
      }
      // private_dc: carrier is the peer path. nostr: public relays already accepted —
      // also fan out over trusted DM carrier for same-origin dual-lab day-to-day
      // (relay subscribe can lag / miss while CRM invite path already uses this bus).
      if (protocol !== "private_dc" && protocol !== "nostr") {
        return result;
      }
      const peerPub = await publishTrustedPrivateDc({
        carrier,
        resolveSelf,
        resolvePeerTrustState: params.resolvePeerTrustState,
        conversationId,
        body: body.trim(),
        messageId: result.messageId,
        idPrefix: "dm",
      });
      // Local append may succeed while peer never sees it — face must not say "accepted".
      if (protocol === "private_dc") {
        return peerPub === "published"
          ? result
          : { ...result, deliveryStatus: "pending" as const };
      }
      return result;
    },
    ...(baseSendAttachment
      ? {
        sendQuarantineAttachment: async ({
          conversationId,
          attachment,
          carrier: protocol,
        }: Parameters<NonNullable<PrivateTrustHomePorts["sendQuarantineAttachment"]>>[0]) => {
          const result = await baseSendAttachment({ conversationId, attachment, carrier: protocol });
          if (!result.ok || protocol !== "private_dc") {
            return result;
          }
          /**
           * Do not reuse result.messageId — remaster may already have published a sealed
           * T3 envelope on the same DM carrier under that id (deliverHomeEnvelope). B
           * dedupes by clientMessageId and would drop this plaintext att-v1, so the peer
           * never sees a decodable pointer chip · Soft invent false · ≠ H-dc Pass.
           */
          const peerPub = await publishTrustedPrivateDc({
            carrier,
            resolveSelf,
            resolvePeerTrustState: params.resolvePeerTrustState,
            conversationId,
            body: encodeAttachmentWireV1(attachment),
            messageId: result.messageId
              ? `att-${result.messageId.trim()}`
              : undefined,
            idPrefix: "att",
          });
          return peerPub === "published"
            ? result
            : { ...result, deliveryStatus: "pending" as const };
        },
      }
      : {}),
    ...(baseEdit
      ? {
        editLocalMessage: async ({
          conversationId,
          messageId,
          body,
        }: Parameters<NonNullable<PrivateTrustHomePorts["editLocalMessage"]>>[0]) => {
          const result = await baseEdit({ conversationId, messageId, body });
          // Best-effort peer sync when private_dc face is active · matrix refuses edits upstream.
          if (ports.resolveProtocolId() === "private_dc") {
            await publishTrustedPrivateDc({
              carrier,
              resolveSelf,
              resolvePeerTrustState: params.resolvePeerTrustState,
              conversationId,
              body: encodeEditWireV1({
                messageId,
                body,
                editedAtUnixMs: result.editedAtUnixMs,
              }),
              messageId: `edit-${messageId.trim()}-${result.editedAtUnixMs}`,
              idPrefix: "edit",
            });
          }
          return result;
        },
      }
      : {}),
    ...(baseDelete
      ? {
        deleteLocalMessage: async ({
          conversationId,
          messageId,
        }: Parameters<NonNullable<PrivateTrustHomePorts["deleteLocalMessage"]>>[0]) => {
          await baseDelete({ conversationId, messageId });
          if (ports.resolveProtocolId() === "private_dc") {
            const deletedAtUnixMs = Date.now();
            await publishTrustedPrivateDc({
              carrier,
              resolveSelf,
              resolvePeerTrustState: params.resolvePeerTrustState,
              conversationId,
              body: encodeDeleteWireV1({ messageId, deletedAtUnixMs }),
              messageId: `del-${messageId.trim()}-${deletedAtUnixMs}`,
              idPrefix: "del",
            });
          }
        },
      }
      : {}),
  };

  return wrapped;
};

export type SubscribeTrustedPeerDmCarrierParams = Readonly<{
  carrier: DmCarrierPort;
  selfPeerId: string;
  trustPorts: TrustPorts;
  onTrustedInbound: (message: DmCarrierMessage) => void | Promise<void>;
}>;

/**
 * Subscribe once: trusted inbound → callback; stranger / mis-addressed → drop (no CRM upsert).
 */
export const subscribeTrustedPeerDmCarrier = (
  params: SubscribeTrustedPeerDmCarrierParams,
): (() => void) => {
  const selfPeerId = normalizePeerPubkey(params.selfPeerId);
  if (!selfPeerId) {
    return () => undefined;
  }

  return params.carrier.subscribe((message) => {
    void (async () => {
      // Lifecycle / invite CRM rides the same carrier · handled by subscribeDmCarrierTrustCrm.
      if (isTrustCrmCarrierBody(message.body)) {
        return;
      }
      let fromPeerTrustState: TrustEdgeState | null | undefined = null;
      try {
        const edges = await params.trustPorts.listEdges();
        const from = normalizePeerPubkey(message.fromPeerId);
        fromPeerTrustState = edges.find(
          (row) => normalizePeerPubkey(row.peerPubkey) === from,
        )?.state ?? null;
      } catch {
        fromPeerTrustState = null;
      }
      const classified = classifyInboundDmCarrier({
        message,
        selfPeerId,
        fromPeerTrustState,
      });
      if (!classified.ok) {
        return;
      }
      await params.onTrustedInbound(classified.message);
    })();
  });
};
