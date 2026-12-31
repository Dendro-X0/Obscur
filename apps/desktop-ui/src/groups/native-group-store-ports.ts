/**
 * K62 — native GroupStore via HostEnginePort + workspace builders.
 * Soft L3 invent / multiparty sync Pass not claimed.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  buildWorkspaceInsertGroupMessageRequest,
  buildWorkspaceInsertGroupTombstoneRequest,
  buildWorkspaceListGroupMessagesRequest,
  buildWorkspaceListGroupsRequest,
  buildWorkspaceUpsertGroupRequest,
} from "@obscur/engine-contracts";
import type {
  GroupStoreInsertMessageParams,
  GroupStoreInsertTombstoneParams,
  GroupStoreMessageRow,
  GroupStorePorts,
  GroupStoreRow,
  GroupStoreUpsertParams,
} from "./group-store-ports";

type GroupWire = Readonly<{
  id?: unknown;
  name?: unknown;
  kind?: unknown;
  relay_url?: unknown;
  joined_at?: unknown;
}>;

type MessageWire = Readonly<{
  event_id?: unknown;
  group_id?: unknown;
  sender_pubkey?: unknown;
  plaintext?: unknown;
  created_at?: unknown;
  received_at?: unknown;
}>;

const mapGroup = (row: GroupWire): GroupStoreRow | null => {
  const id = typeof row.id === "string" ? row.id.trim() : "";
  if (!id) {
    return null;
  }
  return {
    id,
    name: typeof row.name === "string" && row.name.trim() ? row.name.trim() : id,
    kind: typeof row.kind === "string" ? row.kind : "",
    relayUrl: typeof row.relay_url === "string" ? row.relay_url : "",
    joinedAtUnixMs: typeof row.joined_at === "number" ? row.joined_at : 0,
  };
};

const mapMessage = (row: MessageWire): GroupStoreMessageRow | null => {
  const eventId = typeof row.event_id === "string" ? row.event_id.trim() : "";
  const groupId = typeof row.group_id === "string" ? row.group_id.trim() : "";
  if (!eventId || !groupId) {
    return null;
  }
  return {
    eventId,
    groupId,
    senderPubkey: typeof row.sender_pubkey === "string" ? row.sender_pubkey : "",
    plaintext: typeof row.plaintext === "string" ? row.plaintext : "",
    createdAtUnixMs: typeof row.created_at === "number" ? row.created_at : 0,
    receivedAtUnixMs: typeof row.received_at === "number" ? row.received_at : 0,
  };
};

export const createNativeGroupStorePorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): GroupStorePorts => {
  const profileId = params.profileId.trim() || "default";

  return {
    listGroups: async () => {
      const result = await params.host.invoke(
        buildWorkspaceListGroupsRequest({
          profileId,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "workspace.listGroups failed",
        );
      }
      const rows = Array.isArray(result.data) ? (result.data as GroupWire[]) : [];
      return rows
        .map(mapGroup)
        .filter((row): row is GroupStoreRow => row !== null);
    },

    upsertGroup: async (group: GroupStoreUpsertParams) => {
      const id = group.id.trim();
      if (!id) {
        throw new Error("group_id_required");
      }
      const result = await params.host.invoke(
        buildWorkspaceUpsertGroupRequest({
          profileId,
          windowLabel: params.windowLabel,
          group: {
            id,
            profile_id: profileId,
            name: group.name.trim() || id,
            relay_url: group.relayUrl.trim(),
            kind: group.kind.trim() || "private_trust",
            joined_at: group.joinedAtUnixMs,
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "workspace.upsertGroup failed",
        );
      }
    },

    listGroupMessages: async ({ groupId, limit, beforeReceivedAt }) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("group_id_required");
      }
      const result = await params.host.invoke(
        buildWorkspaceListGroupMessagesRequest({
          profileId,
          windowLabel: params.windowLabel,
          payload: {
            groupId: id,
            ...(typeof limit === "number" ? { limit } : {}),
            ...(typeof beforeReceivedAt === "number" ? { beforeReceivedAt } : {}),
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "workspace.listGroupMessages failed",
        );
      }
      const rows = Array.isArray(result.data) ? (result.data as MessageWire[]) : [];
      return rows
        .map(mapMessage)
        .filter((row): row is GroupStoreMessageRow => row !== null);
    },

    insertGroupMessage: async (message: GroupStoreInsertMessageParams) => {
      const eventId = message.eventId.trim();
      const groupId = message.groupId.trim();
      if (!eventId || !groupId) {
        throw new Error("event_id_and_group_id_required");
      }
      const result = await params.host.invoke(
        buildWorkspaceInsertGroupMessageRequest({
          profileId,
          windowLabel: params.windowLabel,
          message: {
            event_id: eventId,
            group_id: groupId,
            profile_id: profileId,
            sender_pubkey: message.senderPubkey.trim() || profileId,
            plaintext: message.plaintext,
            created_at: message.createdAtUnixMs,
            received_at: message.receivedAtUnixMs,
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "workspace.insertGroupMessage failed",
        );
      }
    },

    insertGroupTombstone: async (tombstone: GroupStoreInsertTombstoneParams) => {
      const eventId = tombstone.eventId.trim();
      if (!eventId) {
        throw new Error("event_id_required");
      }
      const result = await params.host.invoke(
        buildWorkspaceInsertGroupTombstoneRequest({
          profileId,
          windowLabel: params.windowLabel,
          tombstone: {
            event_id: eventId,
            profile_id: profileId,
            deleted_at: tombstone.deletedAtUnixMs,
            deleted_by: tombstone.deletedBy.trim() || profileId,
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "workspace.insertGroupTombstone failed",
        );
      }
    },
  };
};
