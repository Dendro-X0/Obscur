/**
 * Hub CX — vite remaster multiparty store residue (localStorage).
 * In-memory linked lab was unfeasible across reload · ≠ multiparty sync Pass.
 */

import type { GroupMemberRow, GroupThreadMessage, JoinedGroupRow } from "./ports";

export const VITE_MULTIPARTY_STORAGE_PREFIX = "obscur.desktop-ui.groups.multiparty.v1";

export type ViteMultipartyStoreSnapshot = Readonly<{
  rows: ReadonlyArray<JoinedGroupRow>;
  messagesByGroup: Readonly<Record<string, ReadonlyArray<GroupThreadMessage>>>;
  membersByGroup: Readonly<Record<string, ReadonlyArray<GroupMemberRow>>>;
}>;

export type ViteMultipartyMutableStore = {
  rows: JoinedGroupRow[];
  messagesByGroup: Map<string, GroupThreadMessage[]>;
  membersByGroup: Map<string, GroupMemberRow[]>;
};

export const getViteMultipartyStorageKey = (profileId: string): string => (
  `${VITE_MULTIPARTY_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

const parseJoinedRow = (value: unknown): JoinedGroupRow | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.id !== "string"
    || typeof value.name !== "string"
    || typeof value.joinedAtUnixMs !== "number"
  ) {
    return null;
  }
  return {
    id: value.id,
    name: value.name,
    kind: typeof value.kind === "string" ? value.kind : "private_trust",
    relayUrl: typeof value.relayUrl === "string" ? value.relayUrl : "",
    joinedAtUnixMs: value.joinedAtUnixMs,
  };
};

const parseMessage = (value: unknown): GroupThreadMessage | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.eventId !== "string"
    || typeof value.groupId !== "string"
    || typeof value.senderPubkey !== "string"
    || typeof value.plaintext !== "string"
    || typeof value.createdAtUnixMs !== "number"
  ) {
    return null;
  }
  return {
    eventId: value.eventId,
    groupId: value.groupId,
    senderPubkey: value.senderPubkey,
    plaintext: value.plaintext,
    createdAtUnixMs: value.createdAtUnixMs,
    receivedAtUnixMs: typeof value.receivedAtUnixMs === "number"
      ? value.receivedAtUnixMs
      : value.createdAtUnixMs,
  };
};

const parseMember = (value: unknown): GroupMemberRow | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.groupId !== "string"
    || typeof value.memberPubkey !== "string"
    || typeof value.addedAtUnixMs !== "number"
  ) {
    return null;
  }
  const role = value.role === "self" || value.role === "invited"
    ? value.role
    : "invited";
  return {
    groupId: value.groupId,
    memberPubkey: value.memberPubkey,
    role,
    addedAtUnixMs: value.addedAtUnixMs,
  };
};

export const emptyViteMultipartyStore = (): ViteMultipartyMutableStore => ({
  rows: [],
  messagesByGroup: new Map(),
  membersByGroup: new Map(),
});

export const parseViteMultipartyStoreSnapshot = (
  value: unknown,
): ViteMultipartyMutableStore => {
  if (!isRecord(value)) {
    return emptyViteMultipartyStore();
  }
  const rows = Array.isArray(value.rows)
    ? value.rows.map(parseJoinedRow).filter((row): row is JoinedGroupRow => row !== null)
    : [];
  const messagesByGroup = new Map<string, GroupThreadMessage[]>();
  if (isRecord(value.messagesByGroup)) {
    for (const [groupId, list] of Object.entries(value.messagesByGroup)) {
      if (!Array.isArray(list)) {
        continue;
      }
      messagesByGroup.set(
        groupId,
        list.map(parseMessage).filter((row): row is GroupThreadMessage => row !== null),
      );
    }
  }
  const membersByGroup = new Map<string, GroupMemberRow[]>();
  if (isRecord(value.membersByGroup)) {
    for (const [groupId, list] of Object.entries(value.membersByGroup)) {
      if (!Array.isArray(list)) {
        continue;
      }
      membersByGroup.set(
        groupId,
        list.map(parseMember).filter((row): row is GroupMemberRow => row !== null),
      );
    }
  }
  return { rows: [...rows], messagesByGroup, membersByGroup };
};

export const readViteMultipartyStore = (profileId: string): ViteMultipartyMutableStore => {
  if (typeof window === "undefined") {
    return emptyViteMultipartyStore();
  }
  try {
    const raw = window.localStorage.getItem(getViteMultipartyStorageKey(profileId));
    if (!raw) {
      return emptyViteMultipartyStore();
    }
    return parseViteMultipartyStoreSnapshot(JSON.parse(raw) as unknown);
  } catch {
    return emptyViteMultipartyStore();
  }
};

export const writeViteMultipartyStore = (
  profileId: string,
  store: ViteMultipartyMutableStore,
): void => {
  if (typeof window === "undefined") {
    return;
  }
  const messagesByGroup: Record<string, GroupThreadMessage[]> = {};
  store.messagesByGroup.forEach((list, groupId) => {
    messagesByGroup[groupId] = [...list];
  });
  const membersByGroup: Record<string, GroupMemberRow[]> = {};
  store.membersByGroup.forEach((list, groupId) => {
    membersByGroup[groupId] = [...list];
  });
  try {
    window.localStorage.setItem(
      getViteMultipartyStorageKey(profileId),
      JSON.stringify({
        rows: store.rows,
        messagesByGroup,
        membersByGroup,
      } satisfies ViteMultipartyStoreSnapshot),
    );
  } catch {
    // best-effort
  }
};
