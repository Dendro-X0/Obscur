/**
 * K57 — port rows kept; labels overlay; edge-only fill; no dual drop.
 */
import { describe, expect, it } from "vitest";
import type { TrustEdgeRow } from "../trust/ports";
import {
  applyMessageOpenedPeerSeeds,
  mergePrivateTrustHomeList,
} from "./merge-private-trust-home-list";
import type { PrivateTrustConversationRow } from "./ports";

describe("mergePrivateTrustHomeList (K57)", () => {
  it("keeps port rows even when not in trust edges (no dual membership drop)", () => {
    const portRows: ReadonlyArray<PrivateTrustConversationRow> = [
      {
        id: "peer-a",
        peerLabel: "a",
        preview: "kernel preview",
        updatedAtUnixMs: 20,
        unreadCount: 1,
      },
    ];
    const edges: ReadonlyArray<TrustEdgeRow> = [];
    expect(mergePrivateTrustHomeList({ portRows, edges })).toEqual(portRows);
  });

  it("overlays displayLabel and adds edge-only trusted peers", () => {
    const portRows: ReadonlyArray<PrivateTrustConversationRow> = [
      {
        id: "peer-a",
        peerLabel: "peer-a",
        preview: "hi",
        updatedAtUnixMs: 10,
      },
    ];
    const edges: ReadonlyArray<TrustEdgeRow> = [
      {
        peerPubkey: "peer-a",
        state: "trusted",
        displayLabel: "Alice",
        trustTier: null,
        updatedAtUnixMs: 10,
      },
      {
        peerPubkey: "peer-b",
        state: "pending",
        displayLabel: null,
        trustTier: null,
        updatedAtUnixMs: 5,
      },
      {
        peerPubkey: "peer-blocked",
        state: "blocked",
        displayLabel: "Nope",
        trustTier: null,
        updatedAtUnixMs: 99,
      },
    ];
    const out = mergePrivateTrustHomeList({ portRows, edges });
    expect(out).toHaveLength(2);
    expect(out[0]).toMatchObject({
      id: "peer-a",
      peerLabel: "Alice",
      preview: "hi",
      updatedAtUnixMs: 10,
    });
    expect(out[1]).toMatchObject({
      id: "peer-b",
      preview: "",
      updatedAtUnixMs: 5,
    });
  });

  it("demotes CRM state strings out of list preview", () => {
    const portRows: ReadonlyArray<PrivateTrustConversationRow> = [
      {
        id: "peer-a",
        peerLabel: "Alice",
        preview: "trusted",
        updatedAtUnixMs: 10,
      },
    ];
    const out = mergePrivateTrustHomeList({ portRows, edges: [] });
    expect(out[0]?.preview).toBe("");
  });

  it("omits self pubkey from home list", () => {
    const self = "aa".repeat(32);
    const peer = "bb".repeat(32);
    const out = mergePrivateTrustHomeList({
      portRows: [
        { id: self, peerLabel: "Me", preview: "hi", updatedAtUnixMs: 2 },
        { id: peer, peerLabel: "Bob", preview: "yo", updatedAtUnixMs: 1 },
      ],
      edges: [
        {
          peerPubkey: self,
          state: "trusted",
          displayLabel: "Me",
          trustTier: null,
          updatedAtUnixMs: 2,
        },
        {
          peerPubkey: peer,
          state: "trusted",
          displayLabel: "Bob",
          trustTier: null,
          updatedAtUnixMs: 1,
        },
      ],
      selfPubkey: self,
    });
    expect(out).toHaveLength(1);
    expect(out[0]?.id).toBe(peer);
  });

  it("applyMessageOpenedPeerSeeds fills missing Message-opened peers", () => {
    const rows: ReadonlyArray<PrivateTrustConversationRow> = [];
    const seeds = new Map<string, PrivateTrustConversationRow>([
      [
        "peer-m",
        {
          id: "peer-m",
          peerLabel: "Morgan",
          preview: "muted",
          updatedAtUnixMs: 42,
        },
      ],
    ]);
    const out = applyMessageOpenedPeerSeeds(rows, seeds);
    expect(out).toEqual([
      {
        id: "peer-m",
        peerLabel: "Morgan",
        preview: "muted",
        updatedAtUnixMs: 42,
      },
    ]);
  });

  it("applyMessageOpenedPeerSeeds does not replace existing rows", () => {
    const rows: ReadonlyArray<PrivateTrustConversationRow> = [
      {
        id: "peer-m",
        peerLabel: "from-ports",
        preview: "hi",
        updatedAtUnixMs: 10,
      },
    ];
    const seeds = new Map<string, PrivateTrustConversationRow>([
      [
        "peer-m",
        {
          id: "peer-m",
          peerLabel: "from-message",
          preview: "trusted",
          updatedAtUnixMs: 99,
        },
      ],
    ]);
    expect(applyMessageOpenedPeerSeeds(rows, seeds)).toEqual(rows);
  });
});
