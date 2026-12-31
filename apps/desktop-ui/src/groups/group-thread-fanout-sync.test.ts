/**
 * P1.2 M1 — group thread fanout codec + L1 dual-port round-trip.
 * Soft invent false · multipartySyncClaimable true (M5 named) · ≠ Soft L3 Fixed · ≠ gaClaimable.
 */

import { afterEach, describe, expect, it } from "vitest";
import { createBroadcastChannelDmCarrier } from "../private-trust/broadcast-channel-dm-carrier";
import {
  applyInboundGroupInviteConsent,
  attachGroupInviteConsent,
  respondGroupInviteConsent,
} from "./group-invite-consent-sync";
import {
  clearPendingGroupInvites,
  listPendingGroupInvites,
} from "./group-invite-pending-store";
import { createLabJoinedGroupsPorts } from "./lab-joined-groups-ports";
import {
  applyInboundGroupThreadMsg,
  attachGroupThreadFanout,
  buildGroupThreadMsgPayload,
  decodeGroupThreadMsg,
  encodeGroupThreadMsg,
  isGroupThreadMsgPlaintext,
  MULTIPARTY_THREAD_FANOUT_CLAIMABLE,
} from "./group-thread-fanout-sync";

afterEach(() => {
  clearPendingGroupInvites();
});

describe("group-thread-fanout-sync · P1.2 M1", () => {
  it("round-trips wire codec · claimable false", () => {
    const payload = buildGroupThreadMsgPayload({
      eventId: "evt-1",
      groupId: "pt-room-1",
      fromPubkey: `aa${"1".repeat(62)}`,
      toPubkey: `bb${"2".repeat(62)}`,
      plaintext: "hello group",
      createdAtUnixMs: 1_700_000_000_000,
    });
    const wire = encodeGroupThreadMsg(payload);
    expect(isGroupThreadMsgPlaintext(wire)).toBe(true);
    expect(decodeGroupThreadMsg(wire)).toEqual(payload);
    expect(MULTIPARTY_THREAD_FANOUT_CLAIMABLE).toBe(true);
  });

  it("extra CRM peers fan out when roster lacks hex peers", async () => {
    const alice = `aa${"1".repeat(62)}`;
    const bob = `bb${"2".repeat(62)}`;
    const channel = `obscur-test-grp-extra-${Date.now()}`;
    const carrierA = createBroadcastChannelDmCarrier({ channelName: channel });
    const carrierB = createBroadcastChannelDmCarrier({ channelName: channel });
    const portsB = createLabJoinedGroupsPorts();
    // Shared room id on B without roster hex peers on A.
    const room = await createLabJoinedGroupsPorts().createJoined({ name: "extra-room" });
    await portsB.createJoined({ name: "extra-room", id: room.id });

    const portsA = attachGroupThreadFanout({
      ports: createLabJoinedGroupsPorts(),
      selfPubkey: alice,
      carrier: carrierA,
      resolveExtraFanoutPeers: async () => [bob],
    });
    // Recreate same id on A without inviting bob (roster thin).
    await portsA.createJoined({ name: "extra-room", id: room.id });

    let ingested = false;
    const stopB = carrierB.subscribe((message) => {
      if (message.toPeerId !== bob) return;
      void applyInboundGroupThreadMsg({
        plaintext: message.body,
        selfPubkey: bob,
        joinedGroupsPorts: portsB,
      }).then((result) => {
        if (result.message) ingested = true;
      });
    });

    const marker = `extra-${Date.now().toString(36)}`;
    await portsA.sendMessage({ groupId: room.id, plaintext: marker });
    await new Promise((resolve) => setTimeout(resolve, 120));
    expect(ingested).toBe(true);
    const onB = await portsB.listMessages(room.id);
    expect(onB.some((row) => row.plaintext === marker)).toBe(true);
    stopB();
    carrierA.close?.();
    carrierB.close?.();
  });

  it("A send → B peer ingest via carrier · Soft invent false", async () => {
    const alice = `aa${"1".repeat(62)}`;
    const bob = `bb${"2".repeat(62)}`;
    const channel = `obscur-test-grp-msg-${Date.now()}`;
    const carrierA = createBroadcastChannelDmCarrier({ channelName: channel });
    const carrierB = createBroadcastChannelDmCarrier({ channelName: channel });

    const portsBBase = createLabJoinedGroupsPorts();
    const portsA = attachGroupThreadFanout({
      ports: attachGroupInviteConsent({
        ports: createLabJoinedGroupsPorts(),
        selfPubkey: alice,
        carrier: carrierA,
      }),
      selfPubkey: alice,
      carrier: carrierA,
    });

    const stopB = carrierB.subscribe((message) => {
      if (message.toPeerId !== bob) {
        return;
      }
      void (async () => {
        await applyInboundGroupInviteConsent({
          plaintext: message.body,
          selfPubkey: bob,
          joinedGroupsPorts: portsBBase,
        });
        await applyInboundGroupThreadMsg({
          plaintext: message.body,
          selfPubkey: bob,
          joinedGroupsPorts: portsBBase,
        });
      })();
    });

    const room = await portsA.createJoined({ name: "fanout-room" });
    await portsA.inviteMember({ groupId: room.id, memberPubkey: bob });
    await new Promise((resolve) => setTimeout(resolve, 80));

    const pending = listPendingGroupInvites();
    expect(pending).toHaveLength(1);
    const accepted = await respondGroupInviteConsent({
      pending: pending[0]!,
      selfPubkey: bob,
      joinedGroupsPorts: portsBBase,
      accept: true,
      carrier: carrierB,
    });
    expect(accepted).toBe("accepted");

    const marker = `grp-m1-${Date.now().toString(36)}`;
    await portsA.sendMessage({ groupId: room.id, plaintext: marker });
    await new Promise((resolve) => setTimeout(resolve, 120));

    const onB = await portsBBase.listMessages(room.id);
    expect(onB.some((row) => row.plaintext === marker && row.senderPubkey === alice)).toBe(true);
    expect(MULTIPARTY_THREAD_FANOUT_CLAIMABLE).toBe(true);

    stopB();
    carrierA.close?.();
    carrierB.close?.();
  });
});
