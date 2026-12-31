/**
 * R13b / R45 / R46 / R48 / R51 / R52 / R54 / R61 — remaster joined-groups + thread + members + leave + rename + clear + delete.
 * Soft L3 / multiparty Pass not claimed · no PWA sealed dump · ≠ Nostr community clone.
 */

export type JoinedGroupRow = Readonly<{
  id: string;
  name: string;
  kind: string;
  relayUrl: string;
  joinedAtUnixMs: number;
}>;

export type CreateJoinedGroupParams = Readonly<{
  name: string;
  /** Defaults to private_trust — remaster room, not PWA community. */
  kind?: string;
  relayUrl?: string;
  /**
   * Optional stable id — used when Accepting a peer group invite so both devices share groupId.
   * ≠ invent multiparty sync Pass.
   */
  id?: string;
}>;

export type GroupThreadMessage = Readonly<{
  eventId: string;
  groupId: string;
  senderPubkey: string;
  plaintext: string;
  createdAtUnixMs: number;
  receivedAtUnixMs: number;
}>;

export type SendGroupThreadMessageParams = Readonly<{
  groupId: string;
  plaintext: string;
}>;

/** R48 — device-local roster row · ≠ live multiparty membership Pass. */
export type GroupMemberRow = Readonly<{
  groupId: string;
  memberPubkey: string;
  role: "self" | "invited";
  addedAtUnixMs: number;
}>;

export type InviteGroupMemberParams = Readonly<{
  groupId: string;
  memberPubkey: string;
}>;

export type RenameJoinedGroupParams = Readonly<{
  groupId: string;
  name: string;
}>;

/** R61 — delete one local group thread message. */
export type DeleteGroupLocalMessageParams = Readonly<{
  groupId: string;
  eventId: string;
}>;

/** P1.2 — peer ingest of fanout wire · ≠ multipartySyncClaimable. */
export type IngestPeerGroupMessageParams = Readonly<{
  groupId: string;
  eventId: string;
  senderPubkey: string;
  plaintext: string;
  createdAtUnixMs: number;
}>;

export type JoinedGroupsPorts = Readonly<{
  /** Joined groups for this profile. */
  listJoined: () => Promise<ReadonlyArray<JoinedGroupRow>>;
  /**
   * R45 — create/upsert a local private-trust room row.
   * ≠ live multiparty sync · ≠ invent Soft L3 group Pass.
   */
  createJoined: (params: CreateJoinedGroupParams) => Promise<JoinedGroupRow>;
  /**
   * R46 — list local group thread messages (newest first from kernel; UI may reverse).
   * ≠ live multiparty sync Pass.
   */
  listMessages: (groupId: string) => Promise<ReadonlyArray<GroupThreadMessage>>;
  /**
   * R46 — insert a local self message into the group thread store.
   * ≠ invent delivered / multiparty Pass.
   */
  sendMessage: (params: SendGroupThreadMessageParams) => Promise<GroupThreadMessage>;
  /**
   * P1.2 — ingest a peer fanout message into the local group thread.
   * Idempotent on eventId · ≠ invent multipartySyncClaimable.
   */
  ingestPeerMessage?: (params: IngestPeerGroupMessageParams) => Promise<GroupThreadMessage>;
  /**
   * R48 — list device-local members for a room.
   * ≠ invent multiparty sync / Soft L3 group Pass.
   */
  listMembers: (groupId: string) => Promise<ReadonlyArray<GroupMemberRow>>;
  /**
   * R48 — add a peer pubkey to the local roster (invite placeholder).
   * ≠ live invite wire · ≠ PWA community CRDT.
   */
  inviteMember: (params: InviteGroupMemberParams) => Promise<GroupMemberRow>;
  /**
   * R48 — remove a peer from the local roster (self row refused).
   */
  removeMember: (params: InviteGroupMemberParams) => Promise<void>;
  /**
   * R51 — leave/hide a room on this device.
   * ≠ invent multiparty leave Pass · ≠ live peer notify.
   */
  leaveJoined: (groupId: string) => Promise<void>;
  /**
   * R52 — rename a joined room on this device.
   * ≠ invent multiparty rename Pass.
   */
  renameJoined: (params: RenameJoinedGroupParams) => Promise<JoinedGroupRow>;
  /**
   * R54 — clear local thread messages for a room on this device.
   * ≠ invent multiparty wipe Pass · ≠ peer remote wipe.
   */
  clearLocalThread: (groupId: string) => Promise<void>;
  /**
   * R61 — delete one local thread message on this device.
   * ≠ invent Soft L3 invent · ≠ multiparty sync Pass · ≠ peer remote delete.
   */
  deleteLocalMessage: (params: DeleteGroupLocalMessageParams) => Promise<void>;
  /**
   * F1d — device-local Groups composer draft residue · ≠ draft sync Pass · ≠ multiparty sync Pass.
   * Optional on older adapters; GroupsDoor falls back to group-composer-drafts helpers.
   */
  setGroupComposerDraft?: (params: Readonly<{
    groupId: string;
    body: string;
  }>) => Promise<void>;
  getGroupComposerDraft?: (groupId: string) => Promise<string>;
  listGroupComposerDraftIds?: () => Promise<ReadonlyArray<string>>;
  clearGroupComposerDraft?: (groupId: string) => Promise<void>;
  clearAllGroupComposerDrafts?: () => Promise<void>;
}>;
