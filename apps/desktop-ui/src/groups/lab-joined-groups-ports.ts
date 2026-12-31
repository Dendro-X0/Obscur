/**
 * R13b / R45 / R46 / R48 / R51 / R52 / R54 / R61 — lab JoinedGroupsPorts with in-session memory store.
 * ≠ PWA community registry · ≠ multiparty sync Pass.
 */

import type {
  CreateJoinedGroupParams,
  DeleteGroupLocalMessageParams,
  GroupMemberRow,
  GroupThreadMessage,
  IngestPeerGroupMessageParams,
  InviteGroupMemberParams,
  JoinedGroupRow,
  JoinedGroupsPorts,
  RenameJoinedGroupParams,
  SendGroupThreadMessageParams,
} from "./ports";

const DEFAULT_KIND = "private_trust";
const LAB_SENDER = "lab-self";

const makeId = (prefix: string): string => {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
};

const normalizePubkey = (value: string): string => value.trim().toLowerCase();

export const createLabJoinedGroupsPorts = (): JoinedGroupsPorts => {
  const rows: JoinedGroupRow[] = [];
  const messagesByGroup = new Map<string, GroupThreadMessage[]>();
  const membersByGroup = new Map<string, GroupMemberRow[]>();
  /** F1d — groupId → draft body · ≠ draft sync Pass · ≠ multiparty sync Pass. */
  const drafts = new Map<string, string>();

  const draftKey = (groupId: string): string => groupId.trim();

  return {
    listJoined: async () => [...rows],
    createJoined: async (params: CreateJoinedGroupParams) => {
      const name = params.name.trim();
      if (!name) {
        throw new Error("Room name required");
      }
      const requestedId = (params.id ?? "").trim();
      if (requestedId) {
        const existing = rows.find((row) => row.id === requestedId);
        if (existing) {
          return existing;
        }
      }
      const row: JoinedGroupRow = {
        id: requestedId || makeId("lab-pt"),
        name,
        kind: (params.kind ?? DEFAULT_KIND).trim() || DEFAULT_KIND,
        relayUrl: (params.relayUrl ?? "").trim(),
        joinedAtUnixMs: Date.now(),
      };
      rows.unshift(row);
      messagesByGroup.set(row.id, []);
      membersByGroup.set(row.id, [{
        groupId: row.id,
        memberPubkey: LAB_SENDER,
        role: "self",
        addedAtUnixMs: row.joinedAtUnixMs,
      }]);
      return row;
    },
    listMessages: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      return [...(messagesByGroup.get(id) ?? [])];
    },
    sendMessage: async (params: SendGroupThreadMessageParams) => {
      const groupId = params.groupId.trim();
      const plaintext = params.plaintext.trim();
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!plaintext) {
        throw new Error("Message required");
      }
      if (!rows.some((row) => row.id === groupId)) {
        throw new Error("Room not found");
      }
      const now = Date.now();
      const message: GroupThreadMessage = {
        eventId: makeId("lab-evt"),
        groupId,
        senderPubkey: LAB_SENDER,
        plaintext,
        createdAtUnixMs: now,
        receivedAtUnixMs: now,
      };
      const existing = messagesByGroup.get(groupId) ?? [];
      messagesByGroup.set(groupId, [message, ...existing]);
      return message;
    },
    ingestPeerMessage: async (params: IngestPeerGroupMessageParams) => {
      const groupId = params.groupId.trim();
      const eventId = params.eventId.trim();
      const senderPubkey = normalizePubkey(params.senderPubkey);
      const plaintext = params.plaintext.trim();
      if (!groupId || !eventId || !senderPubkey || !plaintext) {
        throw new Error("Peer ingest fields required");
      }
      if (!rows.some((row) => row.id === groupId)) {
        throw new Error("Room not found");
      }
      const existing = messagesByGroup.get(groupId) ?? [];
      const prior = existing.find((row) => row.eventId === eventId);
      if (prior) {
        return prior;
      }
      const now = Date.now();
      const message: GroupThreadMessage = {
        eventId,
        groupId,
        senderPubkey,
        plaintext,
        createdAtUnixMs: params.createdAtUnixMs || now,
        receivedAtUnixMs: now,
      };
      messagesByGroup.set(groupId, [message, ...existing]);
      return message;
    },
    listMembers: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      return [...(membersByGroup.get(id) ?? [])];
    },
    inviteMember: async (params: InviteGroupMemberParams) => {
      const groupId = params.groupId.trim();
      const memberPubkey = normalizePubkey(params.memberPubkey);
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!memberPubkey) {
        throw new Error("Member pubkey required");
      }
      if (!rows.some((row) => row.id === groupId)) {
        throw new Error("Room not found");
      }
      const existing = membersByGroup.get(groupId) ?? [];
      if (existing.some((row) => normalizePubkey(row.memberPubkey) === memberPubkey)) {
        throw new Error("Already a member");
      }
      const member: GroupMemberRow = {
        groupId,
        memberPubkey,
        role: "invited",
        addedAtUnixMs: Date.now(),
      };
      membersByGroup.set(groupId, [...existing, member]);
      return member;
    },
    removeMember: async (params: InviteGroupMemberParams) => {
      const groupId = params.groupId.trim();
      const memberPubkey = normalizePubkey(params.memberPubkey);
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!memberPubkey) {
        throw new Error("Member pubkey required");
      }
      const existing = membersByGroup.get(groupId) ?? [];
      const target = existing.find(
        (row) => normalizePubkey(row.memberPubkey) === memberPubkey,
      );
      if (!target) {
        throw new Error("Member not found");
      }
      if (target.role === "self") {
        throw new Error("Cannot remove self from local roster");
      }
      membersByGroup.set(
        groupId,
        existing.filter((row) => normalizePubkey(row.memberPubkey) !== memberPubkey),
      );
    },
    leaveJoined: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      const idx = rows.findIndex((row) => row.id === id);
      if (idx < 0) {
        throw new Error("Room not found");
      }
      rows.splice(idx, 1);
      messagesByGroup.delete(id);
      membersByGroup.delete(id);
    },
    renameJoined: async (params: RenameJoinedGroupParams) => {
      const groupId = params.groupId.trim();
      const name = params.name.trim();
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!name) {
        throw new Error("Room name required");
      }
      const idx = rows.findIndex((row) => row.id === groupId);
      if (idx < 0) {
        throw new Error("Room not found");
      }
      const current = rows[idx]!;
      const next: JoinedGroupRow = { ...current, name };
      rows[idx] = next;
      return next;
    },
    clearLocalThread: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      if (!rows.some((row) => row.id === id)) {
        throw new Error("Room not found");
      }
      messagesByGroup.set(id, []);
    },
    deleteLocalMessage: async (params: DeleteGroupLocalMessageParams) => {
      const groupId = params.groupId.trim();
      const eventId = params.eventId.trim();
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!eventId) {
        throw new Error("Message id required");
      }
      if (!rows.some((row) => row.id === groupId)) {
        throw new Error("Room not found");
      }
      const thread = messagesByGroup.get(groupId) ?? [];
      const next = thread.filter((row) => row.eventId !== eventId);
      if (next.length === thread.length) {
        throw new Error("Message not found");
      }
      messagesByGroup.set(groupId, next);
    },
    setGroupComposerDraft: async ({ groupId, body }) => {
      const id = draftKey(groupId);
      if (!id) {
        throw new Error("groupId required");
      }
      if (!body.trim()) {
        drafts.delete(id);
        return;
      }
      drafts.set(id, body);
    },
    getGroupComposerDraft: async (groupId) => {
      const id = draftKey(groupId);
      if (!id) {
        return "";
      }
      return drafts.get(id) ?? "";
    },
    listGroupComposerDraftIds: async () => [...drafts.keys()],
    clearGroupComposerDraft: async (groupId) => {
      const id = draftKey(groupId);
      if (!id) {
        throw new Error("groupId required");
      }
      drafts.delete(id);
    },
    clearAllGroupComposerDrafts: async () => {
      drafts.clear();
    },
  };
};
