import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { runDiscoverySearch } from "./discovery-search-run";

/**
 * Leave → former friend-code/label still resolves to pubkey → Add contact.
 * ≠ invent contacts from vanity alone · Soft L3 invent false.
 */
describe("leave → re-add via former label", () => {
  it("resolvePeerByLabel finds removed peer · discovery upgrades vanity to pubkey", async () => {
    const self = "a2".repeat(32);
    const peer = "b2".repeat(32);
    const friendCode = "OBSCUR-9BKUZB";
    const ports = createLabTrustPorts({ selfPubkey: self });

    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    await ports.setPeerLabel?.({ peerPubkey: peer, label: friendCode });
    await ports.leavePeer(peer);

    expect((await ports.listEdges()).find((row) => row.peerPubkey === peer)).toBeUndefined();

    const former = await ports.resolvePeerByLabel?.(friendCode);
    expect(former?.peerPubkey).toBe(peer);
    expect(former?.state).toBe("removed");
    expect(former?.displayLabel).toBe(friendCode);

    const result = await runDiscoverySearch({
      query: friendCode,
      plugins: ["people"],
      trustPorts: ports,
      allowRelayFaceEnrich: false,
    });
    expect(result.people.kind).toBe("pubkey");
    if (result.people.kind === "pubkey") {
      expect(result.people.pubkey).toBe(peer);
      expect(result.people.via).toBe("legacy_code");
      expect(result.people.label).toBe(friendCode);
    }
    expect(result.exactPubkey).toBe(peer);

    // Re-add (OOB) works after Leave.
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    expect((await ports.listEdges()).find((row) => row.peerPubkey === peer)?.state)
      .toBe("trusted");
    expect((await ports.listEdges()).find((row) => row.peerPubkey === peer)?.displayLabel)
      .toBe(friendCode);
  });

  it("unknown vanity stays unresolved · no invent", async () => {
    const ports = createLabTrustPorts({ selfPubkey: "c2".repeat(32) });
    const result = await runDiscoverySearch({
      query: "OBSCUR-ZZZZZZ",
      plugins: ["people"],
      trustPorts: ports,
      allowRelayFaceEnrich: false,
    });
    expect(result.people.kind).toBe("vanity_unresolved");
    expect(result.exactPubkey).toBeNull();
  });

  it("Leave → search display name surfaces former peer for Add contact", async () => {
    const self = "d2".repeat(32);
    const peer = "e2".repeat(32);
    const ports = createLabTrustPorts({ selfPubkey: self });

    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    await ports.setPeerLabel?.({ peerPubkey: peer, label: "Ada Lab" });
    await ports.leavePeer(peer);

    expect((await ports.listEdges()).find((row) => row.peerPubkey === peer)).toBeUndefined();

    const byName = await runDiscoverySearch({
      query: "Ada",
      plugins: ["people"],
      trustPorts: ports,
      allowRelayFaceEnrich: false,
    });
    expect(byName.edgeMatches.some((row) => row.edge.peerPubkey === peer)).toBe(true);
    expect(byName.edgeMatches.find((row) => row.edge.peerPubkey === peer)?.edge.state)
      .toBe("removed");

    const exactName = await runDiscoverySearch({
      query: "Ada Lab",
      plugins: ["people"],
      trustPorts: ports,
      allowRelayFaceEnrich: false,
    });
    expect(exactName.people.kind).toBe("pubkey");
    if (exactName.people.kind === "pubkey") {
      expect(exactName.people.pubkey).toBe(peer);
      expect(exactName.people.via).toBe("legacy_code");
    }

    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    expect((await ports.listEdges()).find((row) => row.peerPubkey === peer)?.state)
      .toBe("trusted");
    expect((await ports.listEdges()).find((row) => row.peerPubkey === peer)?.displayLabel)
      .toBe("Ada Lab");
  });
});
