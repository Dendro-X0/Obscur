import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  createTauriAppDataFs,
  type AppDataFsPort,
} from "../quarantine/appdata-fs";
import { createNativeGroupStorePorts } from "./native-group-store-ports";
import type { GroupStorePorts } from "./group-store-ports";
import {
  clearAllGroupComposerDrafts,
  clearGroupComposerDraft,
  listGroupComposerDraftIds,
  readGroupComposerDraft,
  writeGroupComposerDraft,
} from "./group-composer-drafts";
import type {
  CreateJoinedGroupParams,
  GroupMemberRow,
  GroupThreadMessage,
  IngestPeerGroupMessageParams,
  InviteGroupMemberParams,
  JoinedGroupRow,
  JoinedGroupsPorts,
  RenameJoinedGroupParams,
  SendGroupThreadMessageParams,
} from "./ports";

/**
 * R13b / R45 / R46 / R48 / R51 / R52 / R54 / K62 — native joined groups via GroupStorePorts;
 * members + leave via AppData · rename/clear/delete via GroupStore.
 * F1d drafts: device residue via group-composer-drafts · ≠ draft sync Pass · ≠ multiparty sync Pass.
 * Soft L3 Fixed / multiparty Pass not claimed.
 */

const DEFAULT_KIND = "private_trust";

const makeId = (prefix: string): string => {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
};

const normalizePubkey = (value: string): string => value.trim().toLowerCase();

const membersRelativePath = (profileId: string, groupId: string): string => (
  `profiles/${profileId}/group-members/${groupId}.v1.json`
);

const leftRelativePath = (profileId: string): string => (
  `profiles/${profileId}/group-left.v1.json`
);

const parseLeftIds = (raw: string | null): string[] => {
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter((id): id is string => typeof id === "string" && id.trim().length > 0)
      .map((id) => id.trim());
  } catch {
    return [];
  }
};

const parseMembers = (raw: string | null, groupId: string): GroupMemberRow[] => {
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((row): row is GroupMemberRow => (
      row != null
      && typeof row === "object"
      && (row as GroupMemberRow).groupId === groupId
      && typeof (row as GroupMemberRow).memberPubkey === "string"
      && ((row as GroupMemberRow).role === "self" || (row as GroupMemberRow).role === "invited")
      && typeof (row as GroupMemberRow).addedAtUnixMs === "number"
    ));
  } catch {
    return [];
  }
};

const toJoinedRow = (row: Readonly<{
  id: string;
  name: string;
  kind: string;
  relayUrl: string;
  joinedAtUnixMs: number;
}>): JoinedGroupRow => ({
  id: row.id,
  name: row.name,
  kind: row.kind,
  relayUrl: row.relayUrl,
  joinedAtUnixMs: row.joinedAtUnixMs,
});

const toThreadMessage = (row: Readonly<{
  eventId: string;
  groupId: string;
  senderPubkey: string;
  plaintext: string;
  createdAtUnixMs: number;
  receivedAtUnixMs: number;
}>): GroupThreadMessage => ({
  eventId: row.eventId,
  groupId: row.groupId,
  senderPubkey: row.senderPubkey,
  plaintext: row.plaintext,
  createdAtUnixMs: row.createdAtUnixMs,
  receivedAtUnixMs: row.receivedAtUnixMs,
});

export const createNativeJoinedGroupsPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  /** R48 — AppData FS for local member roster (injectable in tests). */
  fs?: AppDataFsPort;
  /** K62 — optional injected GroupStore (tests / composition). */
  groupStore?: GroupStorePorts;
}>): JoinedGroupsPorts => {
  const profileId = params.profileId.trim() || "default";
  const fs = params.fs ?? createTauriAppDataFs();
  const groupStore = params.groupStore ?? createNativeGroupStorePorts({
    host: params.host,
    profileId,
  });

  const readMembers = async (groupId: string): Promise<GroupMemberRow[]> => (
    parseMembers(await fs.readText(membersRelativePath(profileId, groupId)), groupId)
  );

  const writeMembers = async (
    groupId: string,
    members: ReadonlyArray<GroupMemberRow>,
  ): Promise<void> => {
    const dir = `profiles/${profileId}/group-members`;
    if (!(await fs.ensureDirectory(dir))) {
      throw new Error("Member store unavailable");
    }
    if (!(await fs.writeText(membersRelativePath(profileId, groupId), JSON.stringify(members)))) {
      throw new Error("Member store write failed");
    }
  };

  const ensureSelfSeeded = async (groupId: string, joinedAtUnixMs: number): Promise<void> => {
    const existing = await readMembers(groupId);
    if (existing.some((row) => row.role === "self")) {
      return;
    }
    await writeMembers(groupId, [
      {
        groupId,
        memberPubkey: profileId,
        role: "self",
        addedAtUnixMs: joinedAtUnixMs,
      },
      ...existing,
    ]);
  };

  const readLeftIds = async (): Promise<string[]> => (
    parseLeftIds(await fs.readText(leftRelativePath(profileId)))
  );

  const writeLeftIds = async (ids: ReadonlyArray<string>): Promise<void> => {
    const dir = `profiles/${profileId}`;
    if (!(await fs.ensureDirectory(dir))) {
      throw new Error("Leave store unavailable");
    }
    if (!(await fs.writeText(leftRelativePath(profileId), JSON.stringify([...ids])))) {
      throw new Error("Leave store write failed");
    }
  };

  const unmarkLeft = async (groupId: string): Promise<void> => {
    const left = await readLeftIds();
    if (!left.includes(groupId)) {
      return;
    }
    await writeLeftIds(left.filter((id) => id !== groupId));
  };

  return {
    listJoined: async () => {
      const left = new Set(await readLeftIds());
      const rows = await groupStore.listGroups();
      return rows
        .map(toJoinedRow)
        .filter((row) => !left.has(row.id));
    },
    createJoined: async (createParams: CreateJoinedGroupParams) => {
      const name = createParams.name.trim();
      if (!name) {
        throw new Error("Room name required");
      }
      const id = (createParams.id ?? "").trim() || makeId("pt");
      const kind = (createParams.kind ?? DEFAULT_KIND).trim() || DEFAULT_KIND;
      const relayUrl = (createParams.relayUrl ?? "").trim();
      const joinedAtUnixMs = Date.now();
      await groupStore.upsertGroup({
        id,
        name,
        kind,
        relayUrl,
        joinedAtUnixMs,
      });
      await unmarkLeft(id);
      await ensureSelfSeeded(id, joinedAtUnixMs);
      return {
        id,
        name,
        kind,
        relayUrl,
        joinedAtUnixMs,
      };
    },
    listMessages: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      const rows = await groupStore.listGroupMessages({ groupId: id, limit: 100 });
      return rows.map(toThreadMessage);
    },
    sendMessage: async (sendParams: SendGroupThreadMessageParams) => {
      const groupId = sendParams.groupId.trim();
      const plaintext = sendParams.plaintext.trim();
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!plaintext) {
        throw new Error("Message required");
      }
      const now = Date.now();
      const eventId = makeId("evt");
      await groupStore.insertGroupMessage({
        eventId,
        groupId,
        senderPubkey: profileId,
        plaintext,
        createdAtUnixMs: now,
        receivedAtUnixMs: now,
      });
      return {
        eventId,
        groupId,
        senderPubkey: profileId,
        plaintext,
        createdAtUnixMs: now,
        receivedAtUnixMs: now,
      };
    },
    ingestPeerMessage: async (params: IngestPeerGroupMessageParams) => {
      const groupId = params.groupId.trim();
      const eventId = params.eventId.trim();
      const senderPubkey = normalizePubkey(params.senderPubkey);
      const plaintext = params.plaintext.trim();
      if (!groupId || !eventId || !senderPubkey || !plaintext) {
        throw new Error("Peer ingest fields required");
      }
      const existing = await groupStore.listGroupMessages({ groupId, limit: 100 });
      const prior = existing.find((row) => row.eventId === eventId);
      if (prior) {
        return toThreadMessage(prior);
      }
      const now = Date.now();
      const createdAtUnixMs = params.createdAtUnixMs || now;
      await groupStore.insertGroupMessage({
        eventId,
        groupId,
        senderPubkey,
        plaintext,
        createdAtUnixMs,
        receivedAtUnixMs: now,
      });
      return {
        eventId,
        groupId,
        senderPubkey,
        plaintext,
        createdAtUnixMs,
        receivedAtUnixMs: now,
      };
    },
    listMembers: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      const members = await readMembers(id);
      if (members.length === 0) {
        // Rooms created before R48: seed self lazily when listing.
        await ensureSelfSeeded(id, Date.now());
        return readMembers(id);
      }
      return members;
    },
    inviteMember: async (inviteParams: InviteGroupMemberParams) => {
      const groupId = inviteParams.groupId.trim();
      const memberPubkey = normalizePubkey(inviteParams.memberPubkey);
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!memberPubkey) {
        throw new Error("Member pubkey required");
      }
      const existing = await readMembers(groupId);
      const seeded = existing.length > 0
        ? existing
        : [{
            groupId,
            memberPubkey: profileId,
            role: "self" as const,
            addedAtUnixMs: Date.now(),
          }];
      if (seeded.some((row) => normalizePubkey(row.memberPubkey) === memberPubkey)) {
        throw new Error("Already a member");
      }
      const member: GroupMemberRow = {
        groupId,
        memberPubkey,
        role: "invited",
        addedAtUnixMs: Date.now(),
      };
      await writeMembers(groupId, [...seeded, member]);
      return member;
    },
    removeMember: async (removeParams: InviteGroupMemberParams) => {
      const groupId = removeParams.groupId.trim();
      const memberPubkey = normalizePubkey(removeParams.memberPubkey);
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!memberPubkey) {
        throw new Error("Member pubkey required");
      }
      const existing = await readMembers(groupId);
      const target = existing.find(
        (row) => normalizePubkey(row.memberPubkey) === memberPubkey,
      );
      if (!target) {
        throw new Error("Member not found");
      }
      if (target.role === "self") {
        throw new Error("Cannot remove self from local roster");
      }
      await writeMembers(
        groupId,
        existing.filter((row) => normalizePubkey(row.memberPubkey) !== memberPubkey),
      );
    },
    leaveJoined: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      const left = await readLeftIds();
      if (!left.includes(id)) {
        await writeLeftIds([...left, id]);
      }
      // Best-effort clear local roster file for the left room.
      await fs.removeRelative(membersRelativePath(profileId, id));
    },
    renameJoined: async (renameParams: RenameJoinedGroupParams) => {
      const groupId = renameParams.groupId.trim();
      const name = renameParams.name.trim();
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!name) {
        throw new Error("Room name required");
      }
      const left = new Set(await readLeftIds());
      if (left.has(groupId)) {
        throw new Error("Room not found");
      }
      const rows = await groupStore.listGroups();
      const current = rows.find((row) => row.id === groupId);
      if (!current) {
        throw new Error("Room not found");
      }
      await groupStore.upsertGroup({
        id: current.id,
        name,
        kind: current.kind || DEFAULT_KIND,
        relayUrl: current.relayUrl,
        joinedAtUnixMs: current.joinedAtUnixMs || Date.now(),
      });
      return { ...toJoinedRow(current), name };
    },
    clearLocalThread: async (groupId: string) => {
      const id = groupId.trim();
      if (!id) {
        throw new Error("Group id required");
      }
      const rows = await groupStore.listGroupMessages({ groupId: id, limit: 500 });
      const now = Date.now();
      for (const row of rows) {
        await groupStore.insertGroupTombstone({
          eventId: row.eventId,
          deletedAtUnixMs: now,
          deletedBy: profileId,
        });
      }
    },
    deleteLocalMessage: async (deleteParams) => {
      const groupId = deleteParams.groupId.trim();
      const eventId = deleteParams.eventId.trim();
      if (!groupId) {
        throw new Error("Group id required");
      }
      if (!eventId) {
        throw new Error("Message id required");
      }
      const rows = await groupStore.listGroupMessages({ groupId, limit: 500 });
      const exists = rows.some((row) => row.eventId === eventId);
      if (!exists) {
        throw new Error("Message not found");
      }
      await groupStore.insertGroupTombstone({
        eventId,
        deletedAtUnixMs: Date.now(),
        deletedBy: profileId,
      });
    },
    setGroupComposerDraft: async ({ groupId, body }) => {
      writeGroupComposerDraft(profileId, groupId, body);
    },
    getGroupComposerDraft: async (groupId) => (
      readGroupComposerDraft(profileId, groupId)
    ),
    listGroupComposerDraftIds: async () => listGroupComposerDraftIds(profileId),
    clearGroupComposerDraft: async (groupId) => {
      clearGroupComposerDraft(profileId, groupId);
    },
    clearAllGroupComposerDrafts: async () => {
      clearAllGroupComposerDrafts(profileId);
    },
  };
};
