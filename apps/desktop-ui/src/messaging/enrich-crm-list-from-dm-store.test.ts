/**
 * K55 — CRM membership kept; DmStore supplies preview / unread / updatedAt.
 */
import { describe, expect, it } from "vitest";
import { enrichCrmConversationsFromDmStore } from "./enrich-crm-list-from-dm-store";
import type { DmStoreConversationRow } from "./dm-store-ports";
import type { PrivateTrustConversationRow } from "../private-trust/ports";

describe("enrichCrmConversationsFromDmStore (K55)", () => {
  it("enriches matching CRM rows and leaves unmatched CRM rows alone", () => {
    const crm: ReadonlyArray<PrivateTrustConversationRow> = [
      {
        id: "Peer-A",
        peerLabel: "peer-a…",
        preview: "trusted",
        updatedAtUnixMs: 10,
      },
      {
        id: "peer-b",
        peerLabel: "peer-b…",
        preview: "pending",
        updatedAtUnixMs: 5,
      },
    ];
    const dm: ReadonlyArray<DmStoreConversationRow> = [
      {
        id: "peer-a",
        peerPubkey: "peer-a",
        lastEventId: "e1",
        lastMessageAt: 99,
        lastPlaintextPreview: "hello from kernel",
        unreadCount: 2,
      },
    ];
    const out = enrichCrmConversationsFromDmStore(crm, dm);
    expect(out).toHaveLength(2);
    expect(out[0]).toEqual({
      id: "Peer-A",
      peerLabel: "peer-a…",
      preview: "hello from kernel",
      updatedAtUnixMs: 99,
      unreadCount: 2,
    });
    expect(out[1]).toEqual(crm[1]);
  });

  it("does not invent dm-only peers onto the CRM list", () => {
    const crm: ReadonlyArray<PrivateTrustConversationRow> = [
      {
        id: "peer-a",
        peerLabel: "a",
        preview: "trusted",
        updatedAtUnixMs: 1,
      },
    ];
    const dm: ReadonlyArray<DmStoreConversationRow> = [
      {
        id: "peer-orphan",
        peerPubkey: "peer-orphan",
        lastEventId: null,
        lastMessageAt: 50,
        lastPlaintextPreview: "ghost",
        unreadCount: 1,
      },
    ];
    expect(enrichCrmConversationsFromDmStore(crm, dm)).toEqual(crm);
  });

  it("keeps CRM preview when DmStore preview is empty", () => {
    const crm: ReadonlyArray<PrivateTrustConversationRow> = [
      {
        id: "peer-a",
        peerLabel: "a",
        preview: "trusted",
        updatedAtUnixMs: 1,
      },
    ];
    const dm: ReadonlyArray<DmStoreConversationRow> = [
      {
        id: "peer-a",
        peerPubkey: "peer-a",
        lastEventId: null,
        lastMessageAt: null,
        lastPlaintextPreview: "  ",
        unreadCount: 0,
      },
    ];
    expect(enrichCrmConversationsFromDmStore(crm, dm)[0]).toEqual({
      id: "peer-a",
      peerLabel: "a",
      preview: "trusted",
      updatedAtUnixMs: 1,
      unreadCount: 0,
    });
  });
});
