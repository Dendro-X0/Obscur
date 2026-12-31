/**
 * Hub CX — vite remaster private-trust lab residue (localStorage).
 * In-memory lab Map was unfeasible across reload · ≠ Soft L3 invent · ≠ delivered invent.
 */

import type { PrivateTrustConversationRow, PrivateTrustMessageRow } from "./ports";

export const VITE_PRIVATE_TRUST_STORAGE_PREFIX = "obscur.desktop-ui.private-trust.lab.v1";

export type VitePrivateTrustResidue = Readonly<{
  conversations: ReadonlyArray<PrivateTrustConversationRow>;
  messagesByConversation: Readonly<Record<string, ReadonlyArray<PrivateTrustMessageRow>>>;
}>;

export const getVitePrivateTrustStorageKey = (profileId: string): string => (
  `${VITE_PRIVATE_TRUST_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

const parseConversation = (value: unknown): PrivateTrustConversationRow | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.id !== "string"
    || typeof value.peerLabel !== "string"
    || typeof value.preview !== "string"
    || typeof value.updatedAtUnixMs !== "number"
  ) {
    return null;
  }
  const id = value.id.trim().toLowerCase();
  if (!id) {
    return null;
  }
  return {
    id,
    peerLabel: value.peerLabel,
    preview: value.preview,
    updatedAtUnixMs: value.updatedAtUnixMs,
    unreadCount: typeof value.unreadCount === "number" ? value.unreadCount : undefined,
    avatarUrl: typeof value.avatarUrl === "string" ? value.avatarUrl : value.avatarUrl === null
      ? null
      : undefined,
  };
};

const parseMessage = (value: unknown): PrivateTrustMessageRow | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.id !== "string"
    || typeof value.conversationId !== "string"
    || typeof value.body !== "string"
    || (value.direction !== "in" && value.direction !== "out")
    || typeof value.sentAtUnixMs !== "number"
    || (
      value.deliveryStatus !== "accepted"
      && value.deliveryStatus !== "failed"
      && value.deliveryStatus !== "pending"
    )
  ) {
    return null;
  }
  const conversationId = value.conversationId.trim().toLowerCase();
  if (!conversationId) {
    return null;
  }
  const row: PrivateTrustMessageRow = {
    id: value.id,
    conversationId,
    body: value.body,
    direction: value.direction,
    sentAtUnixMs: value.sentAtUnixMs,
    deliveryStatus: value.deliveryStatus,
  };
  if (typeof value.editedAtUnixMs === "number") {
    return { ...row, editedAtUnixMs: value.editedAtUnixMs };
  }
  if (isRecord(value.attachment)
    && typeof value.attachment.quarantineItemId === "string"
    && typeof value.attachment.fileName === "string"
    && typeof value.attachment.mimeType === "string"
    && typeof value.attachment.byteLength === "number"
    && (
      value.attachment.contentAvailabilityState === "available"
      || value.attachment.contentAvailabilityState === "quarantined"
    )
  ) {
    return {
      ...row,
      attachment: {
        quarantineItemId: value.attachment.quarantineItemId,
        fileName: value.attachment.fileName,
        mimeType: value.attachment.mimeType,
        contentAvailabilityState: value.attachment.contentAvailabilityState,
        byteLength: value.attachment.byteLength,
      },
    };
  }
  return row;
};

export const emptyVitePrivateTrustResidue = (): VitePrivateTrustResidue => ({
  conversations: [],
  messagesByConversation: {},
});

export const parseVitePrivateTrustResidue = (value: unknown): VitePrivateTrustResidue => {
  if (!isRecord(value)) {
    return emptyVitePrivateTrustResidue();
  }
  const conversations = Array.isArray(value.conversations)
    ? value.conversations
      .map(parseConversation)
      .filter((row): row is PrivateTrustConversationRow => row !== null)
    : [];
  const messagesByConversation: Record<string, PrivateTrustMessageRow[]> = {};
  if (isRecord(value.messagesByConversation)) {
    for (const [key, rawRows] of Object.entries(value.messagesByConversation)) {
      const id = key.trim().toLowerCase();
      if (!id || !Array.isArray(rawRows)) {
        continue;
      }
      messagesByConversation[id] = rawRows
        .map(parseMessage)
        .filter((row): row is PrivateTrustMessageRow => row !== null);
    }
  }
  return { conversations, messagesByConversation };
};

export const readVitePrivateTrustResidue = (profileId: string): VitePrivateTrustResidue => {
  if (typeof window === "undefined" || !window.localStorage) {
    return emptyVitePrivateTrustResidue();
  }
  try {
    const raw = window.localStorage.getItem(getVitePrivateTrustStorageKey(profileId));
    if (!raw) {
      return emptyVitePrivateTrustResidue();
    }
    return parseVitePrivateTrustResidue(JSON.parse(raw) as unknown);
  } catch {
    return emptyVitePrivateTrustResidue();
  }
};

/** PP2 — module-level lab chat Maps listen so identity recreate does not haunt memory. */
export const VITE_PRIVATE_TRUST_RESIDUE_CHANGED_EVENT =
  "obscur:vite-private-trust-residue-changed" as const;

export const writeVitePrivateTrustResidue = (
  profileId: string,
  residue: VitePrivateTrustResidue,
): void => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      getVitePrivateTrustStorageKey(profileId),
      JSON.stringify({
        conversations: residue.conversations,
        messagesByConversation: residue.messagesByConversation,
      }),
    );
    if (typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new CustomEvent(VITE_PRIVATE_TRUST_RESIDUE_CHANGED_EVENT, {
        detail: {
          profileId: profileId.trim() || "default",
          cleared: residue.conversations.length === 0
            && Object.keys(residue.messagesByConversation).length === 0,
        },
      }));
    }
  } catch {
    // best-effort
  }
};

export const snapshotVitePrivateTrustResidue = (params: Readonly<{
  conversations: Map<string, PrivateTrustConversationRow>;
  messages: Map<string, PrivateTrustMessageRow[]>;
}>): VitePrivateTrustResidue => {
  const messagesByConversation: Record<string, PrivateTrustMessageRow[]> = {};
  for (const [id, rows] of params.messages.entries()) {
    messagesByConversation[id] = [...rows];
  }
  return {
    conversations: Array.from(params.conversations.values()),
    messagesByConversation,
  };
};
