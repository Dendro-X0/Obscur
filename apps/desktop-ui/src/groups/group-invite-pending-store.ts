/**
 * Device-local pending group invite inbox (consent owed).
 * ≠ Soft L3 invent · ≠ multiparty sync Pass · peer must Accept.
 */

export const GROUP_INVITE_PENDING_CHANGED_EVENT = "obscur:group-invite-pending-changed" as const;

export type PendingGroupInvite = Readonly<{
  inviteId: string;
  groupId: string;
  groupName: string;
  relayUrl: string;
  fromPubkey: string;
  createdAtUnixMs: number;
}>;

const pendingByInviteId = new Map<string, PendingGroupInvite>();

const notify = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new CustomEvent(GROUP_INVITE_PENDING_CHANGED_EVENT));
};

export const listPendingGroupInvites = (): ReadonlyArray<PendingGroupInvite> => (
  [...pendingByInviteId.values()].sort((a, b) => b.createdAtUnixMs - a.createdAtUnixMs)
);

export const addPendingGroupInvite = (row: PendingGroupInvite): PendingGroupInvite => {
  const inviteId = row.inviteId.trim();
  const next: PendingGroupInvite = {
    inviteId,
    groupId: row.groupId.trim(),
    groupName: (row.groupName.trim() || row.groupId).trim(),
    relayUrl: (row.relayUrl ?? "").trim(),
    fromPubkey: row.fromPubkey.trim().toLowerCase(),
    createdAtUnixMs: row.createdAtUnixMs || Date.now(),
  };
  if (!inviteId || !next.groupId || !next.fromPubkey) {
    return next;
  }
  pendingByInviteId.set(inviteId, next);
  notify();
  return next;
};

export const removePendingGroupInvite = (inviteId: string): void => {
  const id = inviteId.trim();
  if (!id || !pendingByInviteId.has(id)) {
    return;
  }
  pendingByInviteId.delete(id);
  notify();
};

/** Test/lab helper — clear inbox. */
export const clearPendingGroupInvites = (): void => {
  if (pendingByInviteId.size === 0) {
    return;
  }
  pendingByInviteId.clear();
  notify();
};
