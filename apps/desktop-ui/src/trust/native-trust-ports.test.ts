import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createMemoryAppDataFs } from "../quarantine/appdata-fs";
import { createLabTrustLifecycleBus } from "./lab-trust-lifecycle-bus";
import { createNativeTrustPorts } from "./native-trust-ports";

type EdgeRec = {
  profile_id: string;
  peer_pubkey: string;
  state: string;
  trust_tier: string | null;
  updated_at: number;
};

const createMemoryHost = (profileId: string): HostEnginePort => {
  const edges = new Map<string, EdgeRec>();
  return {
    invoke: async (request: EngineInvokeRequest) => {
      if (request.engine !== "privateTrust") {
        return { ok: false, errorMessage: `unexpected engine ${request.engine}` };
      }
      if (request.method === "listRelationshipEdges") {
        return { ok: true, data: Array.from(edges.values()) };
      }
      if (request.method === "upsertRelationshipEdge") {
        const payload = (request.payload ?? {}) as Readonly<{
          peerPubkey?: string;
          state?: string;
          trustTier?: string | null;
        }>;
        const peer = String(payload.peerPubkey ?? "").toLowerCase();
        const state = String(payload.state ?? "none");
        const trustTier = payload.trustTier ?? null;
        edges.set(peer, {
          profile_id: profileId,
          peer_pubkey: peer,
          state,
          trust_tier: trustTier,
          updated_at: Date.now(),
        });
        return { ok: true, data: null };
      }
      return { ok: false, errorMessage: `unexpected method ${request.method}` };
    },
    getSnapshot: async (engine, scope) => ({
      engine,
      scope,
      phase: "ready",
      revision: 1,
    }),
    subscribe: () => () => undefined,
  };
};

describe("native-trust-ports (R9d)", () => {
  it("leave publishes lifecycle cancel and peer demotes", async () => {
    const pubkeyA = "n1".repeat(32);
    const pubkeyB = "n2".repeat(32);
    const bus = createLabTrustLifecycleBus();
    const portsA = createNativeTrustPorts({
      host: createMemoryHost("a"),
      profileId: "a",
      selfPubkey: pubkeyA,
      lifecycleBus: bus,
    });
    const portsB = createNativeTrustPorts({
      host: createMemoryHost("b"),
      profileId: "b",
      selfPubkey: pubkeyB,
      lifecycleBus: bus,
    });

    await portsA.upsertPeer({ peerPubkey: pubkeyB, state: "trusted" });
    await portsB.upsertPeer({ peerPubkey: pubkeyA, state: "trusted" });
    expect((await portsB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state)
      .toBe("trusted");

    await portsA.leavePeer(pubkeyB);
    expect((await portsB.listEdges()).find((row) => row.peerPubkey === pubkeyA)).toBeUndefined();
  });

  it("ingest lifecycle cancel demotes without inventing from chat", async () => {
    const self = "n3".repeat(32);
    const peer = "n4".repeat(32);
    const ports = createNativeTrustPorts({
      host: createMemoryHost("c"),
      profileId: "c",
      selfPubkey: self,
    });
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    expect(await ports.ingestTrustInvitePlaintext?.("hello")).toBeNull();
    expect((await ports.listEdges())[0]?.state).toBe("trusted");
  });

  it("listEdges / label resolve use resolveSelf (no undeclared selfPubkey)", async () => {
    const self = "n7".repeat(32);
    const peer = "n8".repeat(32);
    const fs = createMemoryAppDataFs();
    const ports = createNativeTrustPorts({
      host: createMemoryHost("e"),
      profileId: "e",
      selfPubkey: self,
      fs,
    });
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    await ports.setPeerLabel?.({ peerPubkey: peer, label: "Tester 2" });
    // Would throw ReferenceError if listEdges/findPeers closed over undeclared selfPubkey.
    const edges = await ports.listEdges();
    expect(edges.find((row) => row.peerPubkey === peer)?.displayLabel).toBe("Tester 2");
    expect(edges.every((row) => row.peerPubkey !== self)).toBe(true);
    expect((await ports.resolvePeerByLabel?.("Tester 2"))?.peerPubkey).toBe(peer);
    expect((await ports.findPeersByLabelQuery?.("Tester"))?.some((row) => row.peerPubkey === peer))
      .toBe(true);
  });

  it("setPeerLabel persists in AppData overlay (R55)", async () => {
    const fs = createMemoryAppDataFs();
    const host = createMemoryHost("d");
    const ports = createNativeTrustPorts({
      host,
      profileId: "d",
      selfPubkey: "n5".repeat(32),
      fs,
    });
    const peer = "n6".repeat(32);
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    await ports.setPeerLabel?.({ peerPubkey: peer, label: "Bob" });
    expect((await ports.listEdges())[0]?.displayLabel).toBe("Bob");
    const reloaded = createNativeTrustPorts({
      host,
      profileId: "d",
      selfPubkey: "n5".repeat(32),
      fs,
    });
    expect((await reloaded.listEdges())[0]?.displayLabel).toBe("Bob");
  });
});
