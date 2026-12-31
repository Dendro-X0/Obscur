/**
 * L1 — group invite consent codec + attach fanout · ≠ Soft L3 invent · ≠ multiparty Pass.
 */

import { afterEach, describe, expect, it } from "vitest";
import { createBroadcastChannelDmCarrier } from "../private-trust/broadcast-channel-dm-carrier";
import { createLabJoinedGroupsPorts } from "./lab-joined-groups-ports";
import {
  applyInboundGroupInviteConsent,
  attachGroupInviteConsent,
  buildGroupInviteConsentPayload,
  decodeGroupInviteConsent,
  encodeGroupInviteConsent,
  isGroupInviteConsentPlaintext,
  respondGroupInviteConsent,
} from "./group-invite-consent-sync";
import {
  clearPendingGroupInvites,
  listPendingGroupInvites,
} from "./group-invite-pending-store";

afterEach(() => {
  clearPendingGroupInvites();
});

describe("group-invite-consent-sync", () => {
  it("round-trips request payload", () => {
    const payload = buildGroupInviteConsentPayload({
      kind: "group_invite_request",
      fromPubkey: `aa${"1".repeat(62)}`,
      toPubkey: `bb${"2".repeat(62)}`,
      groupId: "pt-room-1",
      groupName: "Explore room",
      relayUrl: "wss://nos.lol",
    });
    const wire = encodeGroupInviteConsent(payload);
    expect(isGroupInviteConsentPlaintext(wire)).toBe(true);
    const decoded = decodeGroupInviteConsent(wire);
    expect(decoded?.kind).toBe("group_invite_request");
    expect(decoded?.groupId).toBe("pt-room-1");
    expect(decoded?.groupName).toBe("Explore room");
  });

  it("A invite → B pending · Accept joins shared groupId", async () => {
    const alice = `aa${"1".repeat(62)}`;
    const bob = `bb${"2".repeat(62)}`;
    const channel = `obscur-test-ginv-${Date.now()}`;
    const carrierA = createBroadcastChannelDmCarrier({ channelName: channel });
    const carrierB = createBroadcastChannelDmCarrier({ channelName: channel });
    const portsA = attachGroupInviteConsent({
      ports: createLabJoinedGroupsPorts(),
      selfPubkey: alice,
      carrier: carrierA,
    });
    const portsB = createLabJoinedGroupsPorts();

    const stopB = carrierB.subscribe((message) => {
      if (message.toPeerId !== bob) {
        return;
      }
      void applyInboundGroupInviteConsent({
        plaintext: message.body,
        selfPubkey: bob,
        joinedGroupsPorts: portsB,
      });
    });

    const room = await portsA.createJoined({
      name: "consent-room",
      relayUrl: "wss://nos.lol",
    });
    await portsA.inviteMember({ groupId: room.id, memberPubkey: bob });

    await new Promise((resolve) => setTimeout(resolve, 80));
    const pending = listPendingGroupInvites();
    expect(pending).toHaveLength(1);
    expect(pending[0]?.groupId).toBe(room.id);
    expect(pending[0]?.fromPubkey).toBe(alice);

    // Before Accept, B has no room.
    expect((await portsB.listJoined()).length).toBe(0);

    const result = await respondGroupInviteConsent({
      pending: pending[0]!,
      selfPubkey: bob,
      joinedGroupsPorts: portsB,
      accept: true,
      carrier: carrierB,
    });
    expect(result).toBe("accepted");
    const bRooms = await portsB.listJoined();
    expect(bRooms.some((row) => row.id === room.id)).toBe(true);
    expect(listPendingGroupInvites()).toHaveLength(0);

    stopB();
    carrierA.close?.();
    carrierB.close?.();
  });

  it("resends consent wire when peer already local-invited", async () => {
    const alice = `aa${"1".repeat(62)}`;
    const bob = `bb${"2".repeat(62)}`;
    const channel = `obscur-test-ginv-resend-${Date.now()}`;
    const carrierA = createBroadcastChannelDmCarrier({ channelName: channel });
    const carrierB = createBroadcastChannelDmCarrier({ channelName: channel });
    const portsA = attachGroupInviteConsent({
      ports: createLabJoinedGroupsPorts(),
      selfPubkey: alice,
      carrier: carrierA,
    });
    const portsB = createLabJoinedGroupsPorts();
    let inbound = 0;
    const stopB = carrierB.subscribe((message) => {
      if (message.toPeerId !== bob) {
        return;
      }
      inbound += 1;
      void applyInboundGroupInviteConsent({
        plaintext: message.body,
        selfPubkey: bob,
        joinedGroupsPorts: portsB,
      });
    });

    const room = await portsA.createJoined({ name: "resend-room" });
    await portsA.inviteMember({ groupId: room.id, memberPubkey: bob });
    await new Promise((resolve) => setTimeout(resolve, 50));
    clearPendingGroupInvites();
    await portsA.inviteMember({ groupId: room.id, memberPubkey: bob });
    await new Promise((resolve) => setTimeout(resolve, 80));
    expect(inbound).toBeGreaterThanOrEqual(2);
    expect(listPendingGroupInvites()).toHaveLength(1);

    stopB();
    carrierA.close?.();
    carrierB.close?.();
  });
});
