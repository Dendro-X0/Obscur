/**
 * F1a — index loaded thread rows into lab MessageSearchPorts.
 * Native FTS ports lack indexDocument → no-op.
 * ≠ Soft L3 invent · ≠ search Pass · ≠ kernel FTS claim · ≠ edit/draft sync.
 */

import type { GroupThreadMessage } from "../groups/ports";
import type { PrivateTrustMessageRow } from "../private-trust/ports";
import type {
  LabMessageSearchDocument,
  LabMessageSearchPorts,
} from "./lab-message-search-ports";
import type { MessageSearchPorts } from "./message-search-ports";

export const isLabMessageSearchPorts = (
  ports: MessageSearchPorts | null | undefined,
): ports is LabMessageSearchPorts => (
  Boolean(ports)
  && typeof (ports as LabMessageSearchPorts).indexDocument === "function"
);

export const mapDmRowToLabSearchDocument = (
  row: PrivateTrustMessageRow,
): LabMessageSearchDocument | null => {
  const eventId = row.id.trim();
  const scopeId = row.conversationId.trim();
  if (!eventId || !scopeId) {
    return null;
  }
  const fileName = (row.attachment?.fileName ?? "").trim();
  const mimeType = (row.attachment?.mimeType ?? "").trim();
  /** Text + media file crumbs · device-local index · ≠ cloud search invent. */
  const plaintext = [row.body, fileName, mimeType].filter(Boolean).join("\n");
  return {
    source: "dm",
    eventId,
    scopeId,
    senderPubkey: row.direction === "out" ? "self" : "peer",
    plaintext,
    createdAt: row.sentAtUnixMs,
  };
};

export const mapGroupRowToLabSearchDocument = (
  row: GroupThreadMessage,
): LabMessageSearchDocument | null => {
  const eventId = row.eventId.trim();
  const scopeId = row.groupId.trim();
  if (!eventId || !scopeId) {
    return null;
  }
  return {
    source: "group",
    eventId,
    scopeId,
    senderPubkey: row.senderPubkey.trim() || "unknown",
    plaintext: row.plaintext,
    createdAt: row.createdAtUnixMs,
  };
};

/** Returns number of documents indexed · 0 when ports are native/absent. */
export const tryIndexLabSearchDocuments = (
  ports: MessageSearchPorts | null | undefined,
  docs: ReadonlyArray<LabMessageSearchDocument | null | undefined>,
): number => {
  if (!isLabMessageSearchPorts(ports)) {
    return 0;
  }
  let indexed = 0;
  for (const doc of docs) {
    if (!doc) {
      continue;
    }
    ports.indexDocument(doc);
    indexed += 1;
  }
  return indexed;
};

export const indexDmThreadIntoLabSearch = (
  ports: MessageSearchPorts | null | undefined,
  rows: ReadonlyArray<PrivateTrustMessageRow>,
): number => (
  tryIndexLabSearchDocuments(
    ports,
    rows.map((row) => mapDmRowToLabSearchDocument(row)),
  )
);

export const indexGroupThreadIntoLabSearch = (
  ports: MessageSearchPorts | null | undefined,
  rows: ReadonlyArray<GroupThreadMessage>,
): number => (
  tryIndexLabSearchDocuments(
    ports,
    rows.map((row) => mapGroupRowToLabSearchDocument(row)),
  )
);
