import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "./lab-trust-ports";
import { isTrustHomeListState } from "./ports";

describe("lab TrustPorts (PT1 / PT3)", () => {
  it("upserts trusted without inventing from messages", async () => {
    const ports = createLabTrustPorts();
    expect(await ports.listEdges()).toEqual([]);
    const row = await ports.upsertPeer({
      peerPubkey: "AABBCCDD11223344556677889900AABBCCDD11223344556677889900aabbccdd",
      state: "trusted",
    });
    expect(row.state).toBe("trusted");
    expect(row.peerPubkey).toBe(row.peerPubkey.toLowerCase());
    const listed = await ports.listEdges();
    expect(listed).toHaveLength(1);
    expect(isTrustHomeListState(listed[0].state)).toBe(true);
  });

  it("block and remove hide from active directory list semantics", async () => {
    const ports = createLabTrustPorts();
    // ≠ LAB_SELF ("11"×32) · self-trust is refused
    const peer = "22".repeat(32);
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    await ports.setBlocked(peer);
    expect((await ports.listEdges())[0].state).toBe("blocked");
    await ports.removePeer(peer);
    expect(await ports.listEdges()).toEqual([]);
  });

  it("sendTrustRequest → pending and accept → trusted (PT3)", async () => {
    const self = "aa".repeat(32);
    const peer = "bb".repeat(32);
    const ports = createLabTrustPorts({ selfPubkey: self });
    const sent = await ports.sendTrustRequest(peer);
    expect(sent.edge.state).toBe("pending");
    expect(sent.plaintext).toMatch(/^obscur\.trust\.invite\.v1:/);
    expect(sent.deliveryStatus).toBe("local_only");

    const accepted = await ports.acceptTrustInvite(peer);
    expect(accepted.edge.state).toBe("trusted");
  });

  it("mute and unmute (M1a)", async () => {
    const ports = createLabTrustPorts({ selfPubkey: "ee".repeat(32) });
    const peer = "ff".repeat(32);
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    expect((await ports.mutePeer(peer)).state).toBe("muted");
    expect((await ports.unmutePeer(peer)).state).toBe("trusted");
  });

  it("ingestTrustInvitePlaintext applies CRM without chat invent", async () => {
    const self = "cc".repeat(32);
    const peer = "dd".repeat(32);
    const sender = createLabTrustPorts({ selfPubkey: peer });
    const receiver = createLabTrustPorts({ selfPubkey: self });
    const sent = await sender.sendTrustRequest(self);
    const ingested = await receiver.ingestTrustInvitePlaintext?.(sent.plaintext!);
    expect(ingested?.edge.state).toBe("pending");
    expect(ingested?.edge.peerPubkey).toBe(peer);
    expect(await receiver.ingestTrustInvitePlaintext?.("hello chat")).toBeNull();
  });

  it("setPeerLabel stores local display alias (R55)", async () => {
    const ports = createLabTrustPorts();
    const peer = "ab".repeat(32);
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    const labeled = await ports.setPeerLabel?.({ peerPubkey: peer, label: "Ada" });
    expect(labeled?.displayLabel).toBe("Ada");
    expect((await ports.listEdges())[0]?.displayLabel).toBe("Ada");
    await ports.setPeerLabel?.({ peerPubkey: peer, label: "  " });
    expect((await ports.listEdges())[0]?.displayLabel).toBeNull();
  });

  it("refuses trusting self and omits self from listEdges", async () => {
    const self = "ee".repeat(32);
    const ports = createLabTrustPorts({ selfPubkey: self });
    await expect(
      ports.upsertPeer({ peerPubkey: self, state: "trusted" }),
    ).rejects.toThrow(/cannot_trust_self/);
    expect(await ports.listEdges()).toEqual([]);
  });

  it("setPeerLabel stashes Share Me meta before Connect (≠ invent edge)", async () => {
    const ports = createLabTrustPorts();
    const peer = "cd".repeat(32);
    const stashed = await ports.setPeerLabel?.({
      peerPubkey: peer,
      label: "DemoUser",
      avatarUrl: "https://example.com/a.png",
    });
    expect(stashed?.state).toBe("none");
    expect(stashed?.displayLabel).toBe("DemoUser");
    expect(stashed?.avatarUrl).toBe("https://example.com/a.png");
    expect(await ports.listEdges()).toHaveLength(0);

    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    const edge = (await ports.listEdges())[0];
    expect(edge?.displayLabel).toBe("DemoUser");
    expect(edge?.avatarUrl).toBe("https://example.com/a.png");
  });

  it("resolveSelfPubkey wins over boot self for invite fromPubkey", async () => {
    const boot = "11".repeat(32);
    const live = "aa".repeat(32);
    const peer = "bb".repeat(32);
    let fromInBody = "";
    const ports = createLabTrustPorts({
      selfPubkey: boot,
      resolveSelfPubkey: () => live,
      deliverHomeEnvelope: async ({ envelope }) => {
        const json = envelope.split("obscur.trust.invite.v1:")[1] ?? "";
        try {
          fromInBody = String((JSON.parse(json) as { fromPubkey?: string }).fromPubkey ?? "");
        } catch {
          fromInBody = "";
        }
        return { id: "invite-ack", status: "accepted" };
      },
    });
    const sent = await ports.sendTrustRequest(peer);
    expect(sent.deliveryStatus).toBe("accepted");
    expect(fromInBody).toBe(live);
    expect(fromInBody).not.toBe(boot);
  });

  it("leave publishes lifecycle cancel via deliverHomeEnvelope when bus absent", async () => {
    const self = "aa".repeat(32);
    const peer = "bb".repeat(32);
    const delivered: string[] = [];
    const ports = createLabTrustPorts({
      selfPubkey: self,
      deliverHomeEnvelope: async ({ conversationId, envelope }) => {
        delivered.push(`${conversationId}:${envelope}`);
        return { id: "life-ack", status: "accepted" };
      },
    });
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    await ports.leavePeer(peer);
    // OOB add → connection_added · leave → connection_cancel
    expect(delivered).toHaveLength(2);
    expect(delivered[0]?.startsWith(`${peer}:obscur.trust.lifecycle.v1:`)).toBe(true);
    expect(delivered[0]).toContain("connection_added");
    expect(delivered[1]).toContain("connection_cancel");
    expect(await ports.listEdges()).toEqual([]);
  });
});


