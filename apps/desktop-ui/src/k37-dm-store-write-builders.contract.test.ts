/**
 * K37 / #2100 — every frozen DM method has a typed buildDm* one-hop helper.
 * Soft L3 invent not claimed · Tor Verified not claimed · ≠ U1 visual extract.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  buildDmInsertMessageRequest,
  buildDmUpsertConversationRequest,
  DM_ENGINE_METHODS,
} from "@obscur/engine-contracts";
import { K36_DM_METHODS } from "./k36-remaster-ipc-consumer-allowlist";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const DM_METHODS_SRC = join(
  REPO_ROOT,
  "packages/obscur-engine-contracts/src/dm-engine-methods.ts",
);

/** Method → expected builder export name. */
const BUILDER_BY_METHOD: Readonly<Record<string, string>> = {
  getThread: "buildDmGetThreadRequest",
  listConversations: "buildDmListConversationsRequest",
  getConversation: "buildDmGetConversationRequest",
  insertMessage: "buildDmInsertMessageRequest",
  upsertConversation: "buildDmUpsertConversationRequest",
  markConversationRead: "buildDmMarkConversationReadRequest",
  markConversationUnread: "buildDmMarkConversationUnreadRequest",
  listTombstones: "buildDmListTombstonesRequest",
  insertTombstone: "buildDmInsertTombstoneRequest",
  insertTombstones: "buildDmInsertTombstonesRequest",
  deleteAllTombstones: "buildDmDeleteAllTombstonesRequest",
  deleteMessages: "buildDmDeleteMessagesRequest",
  deleteMessage: "buildDmDeleteMessageRequest",
  enqueueOutbox: "buildDmEnqueueOutboxRequest",
  getOutbox: "buildDmGetOutboxRequest",
  listOutboxDue: "buildDmListOutboxDueRequest",
  bumpOutboxAttempt: "buildDmBumpOutboxAttemptRequest",
  removeOutbox: "buildDmRemoveOutboxRequest",
};

describe("K37 DM store write builders · messaging API parity", () => {
  it("pins design · Tor Verified / Soft L3 invent not claimed", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k37-dm-store-write-builders-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K37");
    expect(design).toContain("insertMessage");
    expect(design).toContain("upsertConversation");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
  });

  it("DM_ENGINE_METHODS ⊆ K36 freeze · every method has buildDm* helper", () => {
    const methods = Object.values(DM_ENGINE_METHODS);
    expect(methods.sort()).toEqual([...K36_DM_METHODS].sort());
    const src = readFileSync(DM_METHODS_SRC, "utf8");
    const missing: string[] = [];
    for (const method of methods) {
      const builder = BUILDER_BY_METHOD[method];
      if (!builder || !src.includes(`export const ${builder}`)) {
        missing.push(`${method} → ${builder ?? "(no mapping)"}`);
      }
    }
    expect(missing, missing.join("\n")).toEqual([]);
    expect(src).toContain("buildDmInsertMessageRequest");
    expect(src).toContain("buildDmUpsertConversationRequest");
    expect(src).toContain("K37");
  });

  it("runtime builders emit dm.insertMessage / dm.upsertConversation", () => {
    const insert = buildDmInsertMessageRequest({
      profileId: "lab-a",
      payload: {
        event_id: "evt1",
        profile_id: "lab-a",
        conversation_id: "peer1",
        sender_pubkey: "aa".repeat(32),
        recipient_pubkey: "bb".repeat(32),
        plaintext: "hi",
        kind: 1,
        created_at: 1,
        received_at: 2,
        is_outgoing: true,
        reply_to_event_id: null,
        has_attachment: false,
      },
    });
    expect(insert).toMatchObject({
      engine: "dm",
      method: DM_ENGINE_METHODS.insertMessage,
    });
    const upsert = buildDmUpsertConversationRequest({
      profileId: "lab-a",
      payload: {
        id: "peer1",
        profile_id: "lab-a",
        peer_pubkey: "bb".repeat(32),
        unread_count: 0,
      },
    });
    expect(upsert).toMatchObject({
      engine: "dm",
      method: DM_ENGINE_METHODS.upsertConversation,
    });
  });
});
