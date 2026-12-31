/**
 * R5k — linked lab JoinedGroupsPorts pair (shared store · distinct senders).
 * Lab dual-port sync ≠ multiparty sync Pass · ≠ live mesh.
 * Optional profileId → vite multiparty residue (reload-safe stranger CX).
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
import {
  emptyViteMultipartyStore,
  readViteMultipartyStore,
  writeViteMultipartyStore,
  type ViteMultipartyMutableStore,
} from "./vite-multiparty-residue";

const DEFAULT_KIND = "private_trust";

const makeId = (prefix: string): string => {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
};

const normalizePubkey = (value: string): string => value.trim().toLowerCase();

export type LinkedLabJoinedGroupsPair = Readonly<{
  alice: JoinedGroupsPorts;
  bob: JoinedGroupsPorts;
  alicePubkey: string;
  bobPubkey: string;
}>;

export type CreateLinkedLabJoinedGroupsPairParams = Readonly<{
  /**
   * Hub CX — when set, hydrate/persist shared multiparty store via vite residue.
   * Omit for pure in-memory (multiparty sync L1 soaks).
   */
  profileId?: string;
}>;

const createBoundPorts = (
  selfPubkey: string,
  store: ViteMultipartyMutableStore,
  onPersist?: () => void,
): JoinedGroupsPorts => {
  const self = normalizePubkey(selfPubkey);
  /** F1d — per-bound device draft map · ≠ shared multiparty draft sync. */
  const drafts = new Map<string, string>();
  const draftKey = (groupId: string): string => groupId.trim();
  const persist = (): void => {
    onPersist?.();
  };
  return {
    listJoined: async () => [...store.rows],
    createJoined: async (params: CreateJoinedGroupParams) => {
      const name = params.name.trim();
      if (!name) {
        throw new Error("Room name required");
      }
      const id = (params.id ?? "").trim() || makeId("lab-pt");
      const existing = store.rows.find((row) => row.id === id);
      if (existing) {
        return existing;
      }
      const row: JoinedGroupRow = {
        id,
        name,
        kind: (params.kind ?? DEFAULT_KIND).trim() || DEFAULT_KIND,
        relayUrl: (params.relayUrl ?? "").trim(),
        joinedAtUnixMs: Date.now(),
      };
      store.rows.unshift(row);
      store.messagesByGroup.set(row.id, []);
      store.membersByGroup.set(row.id, [{
        groupId: row.id,
        memberPubkey: self,
        role: "self",
        addedAtUnixMs: row.joinedAtUnixMs,
      }]);
      persist();
      return row;
    },
    listMessages: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      return [...(store.messagesByGroup.get(id) ?? [])];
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
      if (!store.rows.some((row) => row.id === groupId)) {
        throw new Error("Room not found");
      }
      const members = store.membersByGroup.get(groupId) ?? [];
      if (!members.some((row) => normalizePubkey(row.memberPubkey) === self)) {
        throw new Error("Not a member");
      }
      const now = Date.now();
      const message: GroupThreadMessage = {
        eventId: makeId("lab-evt"),
        groupId,
        senderPubkey: self,
        plaintext,
        createdAtUnixMs: now,
        receivedAtUnixMs: now,
      };
      const existing = store.messagesByGroup.get(groupId) ?? [];
      store.messagesByGroup.set(groupId, [message, ...existing]);
      persist();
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
      if (!store.rows.some((row) => row.id === groupId)) {
        throw new Error("Room not found");
      }
      const existing = store.messagesByGroup.get(groupId) ?? [];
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
      store.messagesByGroup.set(groupId, [message, ...existing]);
      persist();
      return message;
    },
    listMembers: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      return [...(store.membersByGroup.get(id) ?? [])];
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
      if (!store.rows.some((row) => row.id === groupId)) {
        throw new Error("Room not found");
      }
      const existing = store.membersByGroup.get(groupId) ?? [];
      if (existing.some((row) => normalizePubkey(row.memberPubkey) === memberPubkey)) {
        throw new Error("Already a member");
      }
      const member: GroupMemberRow = {
        groupId,
        memberPubkey,
        role: "invited",
        addedAtUnixMs: Date.now(),
      };
      store.membersByGroup.set(groupId, [...existing, member]);
      persist();
      return member;
    },
    removeMember: async (params: InviteGroupMemberParams) => {
      const groupId = params.groupId.trim();
      const memberPubkey = normalizePubkey(params.memberPubkey);
      if (!groupId || !memberPubkey) {
        throw new Error("Group id and member required");
      }
      const existing = store.membersByGroup.get(groupId) ?? [];
      const target = existing.find(
        (row) => normalizePubkey(row.memberPubkey) === memberPubkey,
      );
      if (!target) {
        throw new Error("Member not found");
      }
      if (normalizePubkey(target.memberPubkey) === self && target.role === "self") {
        throw new Error("Cannot remove self from local roster");
      }
      store.membersByGroup.set(
        groupId,
        existing.filter((row) => normalizePubkey(row.memberPubkey) !== memberPubkey),
      );
      persist();
    },
    leaveJoined: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      const members = store.membersByGroup.get(id) ?? [];
      store.membersByGroup.set(
        id,
        members.filter((row) => normalizePubkey(row.memberPubkey) !== self),
      );
      const remaining = store.membersByGroup.get(id) ?? [];
      if (remaining.length === 0) {
        const idx = store.rows.findIndex((row) => row.id === id);
        if (idx >= 0) {
          store.rows.splice(idx, 1);
        }
        store.messagesByGroup.delete(id);
        store.membersByGroup.delete(id);
      }
      persist();
    },
    renameJoined: async (params: RenameJoinedGroupParams) => {
      const groupId = params.groupId.trim();
      const name = params.name.trim();
      if (!groupId || !name) {
        throw new Error("Group id and name required");
      }
      const idx = store.rows.findIndex((row) => row.id === groupId);
      if (idx < 0) {
        throw new Error("Room not found");
      }
      const next: JoinedGroupRow = { ...store.rows[idx]!, name };
      store.rows[idx] = next;
      persist();
      return next;
    },
    clearLocalThread: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      if (!store.rows.some((row) => row.id === id)) {
        throw new Error("Room not found");
      }
      store.messagesByGroup.set(id, []);
      persist();
    },
    deleteLocalMessage: async (params: DeleteGroupLocalMessageParams) => {
      const groupId = params.groupId.trim();
      const eventId = params.eventId.trim();
      if (!groupId || !eventId) {
        throw new Error("Group id and message id required");
      }
      const thread = store.messagesByGroup.get(groupId) ?? [];
      const next = thread.filter((row) => row.eventId !== eventId);
      if (next.length === thread.length) {
        throw new Error("Message not found");
      }
      store.messagesByGroup.set(groupId, next);
      persist();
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

export const createLinkedLabJoinedGroupsPair = (
  params?: CreateLinkedLabJoinedGroupsPairParams,
): LinkedLabJoinedGroupsPair => {
  const alicePubkey = `aa${"1".repeat(62)}`;
  const bobPubkey = `bb${"2".repeat(62)}`;
  const persistProfileId = params?.profileId?.trim() || "";
  const store: ViteMultipartyMutableStore = persistProfileId
    ? readViteMultipartyStore(persistProfileId)
    : emptyViteMultipartyStore();
  const onPersist = persistProfileId
    ? (): void => {
      writeViteMultipartyStore(persistProfileId, store);
    }
    : undefined;
  return {
    alicePubkey,
    bobPubkey,
    alice: createBoundPorts(alicePubkey, store, onPersist),
    bob: createBoundPorts(bobPubkey, store, onPersist),
  };
};

export type MultipartySyncLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  multipartySyncClaimable: false;
  aliceSawBob: boolean;
  bobSawAlice: boolean;
  detail: string;
}>;

/** Dual-port lab proof · Pass always false. */
export const runMultipartySyncLabSoak = async (): Promise<MultipartySyncLabSoakResult> => {
  const pair = createLinkedLabJoinedGroupsPair();
  const room = await pair.alice.createJoined({ name: "sync-lab" });
  await pair.alice.inviteMember({ groupId: room.id, memberPubkey: pair.bobPubkey });
  await pair.alice.sendMessage({ groupId: room.id, plaintext: "hello from alice" });
  await pair.bob.sendMessage({ groupId: room.id, plaintext: "hello from bob" });
  const aliceView = await pair.alice.listMessages(room.id);
  const bobView = await pair.bob.listMessages(room.id);
  const bobSawAlice = bobView.some((row) => (
    row.senderPubkey === pair.alicePubkey && row.plaintext.includes("alice")
  ));
  const aliceSawBob = aliceView.some((row) => (
    row.senderPubkey === pair.bobPubkey && row.plaintext.includes("bob")
  ));
  const ok = bobSawAlice && aliceSawBob && aliceView.length >= 2 && bobView.length >= 2;
  return {
    ok,
    classification: ok ? "Landed" : "Blocked",
    multipartySyncClaimable: false,
    aliceSawBob,
    bobSawAlice,
    detail: ok
      ? "Multiparty sync L1 Landed — linked lab dual-port · multiparty sync Pass not claimed · ≠ live mesh"
      : "Multiparty sync L1 Blocked — dual-port visibility failed · Pass not claimed",
  };
};
