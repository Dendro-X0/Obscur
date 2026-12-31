import { describe, expect, it, vi } from "vitest";
import { encodeFriendCodeV2 } from "../trust/share-contact-wave-b";
import type { TrustEdgeRow, TrustPorts } from "../trust/ports";
import type { MessageSearchPorts } from "../search/message-search-ports";
import {
  classifyDiscoveryQueryKind,
  matchTrustEdges,
  runDiscoverySearch,
} from "./discovery-search-run";
import type { DiscoveryPeopleResolve } from "./discovery-people-resolve";

const PUBKEY_A = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const PUBKEY_B = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";

const edge = (
  peerPubkey: string,
  displayLabel?: string | null,
): TrustEdgeRow => ({
  peerPubkey,
  state: "trusted",
  trustTier: null,
  updatedAtUnixMs: 1,
  displayLabel,
});

describe("discovery-search-run", () => {
  it("classifies share tokens vs text", () => {
    const pubkey: DiscoveryPeopleResolve = {
      kind: "pubkey",
      pubkey: PUBKEY_A,
      via: "hex",
    };
    expect(classifyDiscoveryQueryKind(PUBKEY_A, pubkey)).toBe("share_token");
    expect(classifyDiscoveryQueryKind("hello", { kind: "none" })).toBe("text");
  });

  it("matches trust edges by label and pubkey substring", () => {
    const matches = matchTrustEdges(
      [edge(PUBKEY_A, "Alice Lab"), edge(PUBKEY_B, "Bob")],
      "alice",
      null,
    );
    expect(matches).toHaveLength(1);
    expect(matches[0]?.matchedOn).toBe("label");
    expect(matches[0]?.edge.peerPubkey).toBe(PUBKEY_A);

    const byHex = matchTrustEdges([edge(PUBKEY_B)], "bbbbbbbb", null);
    expect(byHex[0]?.matchedOn).toBe("pubkey");
  });

  it("runs people resolve and skips message FTS for OB2 tokens", async () => {
    const search = vi.fn(async () => ([
      {
        source: "dm",
        eventId: "e1",
        scopeId: "s1",
        senderPubkey: PUBKEY_A,
        plaintext: "hi",
        createdAt: 1,
        rank: 1,
      },
    ]));
    const messageSearchPorts: MessageSearchPorts = { search };
    const trustPorts: TrustPorts = {
      listEdges: async () => [edge(PUBKEY_A, "Alice")],
      upsertPeer: async () => edge(PUBKEY_A),
      setBlocked: async () => edge(PUBKEY_A),
      unblockPeer: async () => edge(PUBKEY_A),
      removePeer: async () => edge(PUBKEY_A),
      leavePeer: async () => edge(PUBKEY_A),
      mutePeer: async () => edge(PUBKEY_A),
      unmutePeer: async () => edge(PUBKEY_A),
      sendTrustRequest: async () => ({ edge: edge(PUBKEY_A) }),
      acceptTrustInvite: async () => ({ edge: edge(PUBKEY_A) }),
    };

    const ob2 = encodeFriendCodeV2({ pubkey: PUBKEY_A });
    const result = await runDiscoverySearch({
      query: ob2,
      plugins: ["people", "messages", "communities"],
      trustPorts,
      messageSearchPorts,
      allowRelayFaceEnrich: false,
    });

    expect(result.queryKind).toBe("share_token");
    expect(result.exactPubkey).toBe(PUBKEY_A);
    expect(result.hits).toEqual([]);
    expect(search).not.toHaveBeenCalled();
  });

  it("searches messages for free text and surfaces edge matches", async () => {
    const messageSearchPorts: MessageSearchPorts = {
      search: async () => ([
        {
          source: "dm",
          eventId: "e2",
          scopeId: "s2",
          senderPubkey: PUBKEY_B,
          plaintext: "weekend plans",
          createdAt: 2,
          rank: 2,
        },
      ]),
    };
    const trustPorts: TrustPorts = {
      listEdges: async () => [edge(PUBKEY_A, "Weekend buddy")],
      upsertPeer: async () => edge(PUBKEY_A),
      setBlocked: async () => edge(PUBKEY_A),
      unblockPeer: async () => edge(PUBKEY_A),
      removePeer: async () => edge(PUBKEY_A),
      leavePeer: async () => edge(PUBKEY_A),
      mutePeer: async () => edge(PUBKEY_A),
      unmutePeer: async () => edge(PUBKEY_A),
      sendTrustRequest: async () => ({ edge: edge(PUBKEY_A) }),
      acceptTrustInvite: async () => ({ edge: edge(PUBKEY_A) }),
    };

    const result = await runDiscoverySearch({
      query: "weekend",
      plugins: ["people", "messages"],
      trustPorts,
      messageSearchPorts,
      allowRelayFaceEnrich: false,
    });

    expect(result.queryKind).toBe("text");
    expect(result.edgeMatches[0]?.matchedOn).toBe("label");
    expect(result.hits).toHaveLength(1);
    expect(result.status).toContain("local contact match");
  });

  it("honors AbortSignal", async () => {
    const controller = new AbortController();
    controller.abort();
    await expect(runDiscoverySearch({
      query: "anything",
      plugins: ["people"],
      signal: controller.signal,
      allowRelayFaceEnrich: false,
    })).rejects.toMatchObject({ name: "AbortError" });
  });
});
