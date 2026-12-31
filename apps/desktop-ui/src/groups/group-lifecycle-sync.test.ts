import { describe, expect, it } from "vitest";
import { createBroadcastChannelDmCarrier } from "../private-trust/broadcast-channel-dm-carrier";
import { subscribeDmCarrierTrustCrm } from "../private-trust/dm-carrier-trust-crm";
import {
  applyInboundGroupLifecycle,
  attachGroupLifecycleNotify,
} from "./group-lifecycle-sync";
import { createLinkedLabJoinedGroupsPair } from "./linked-lab-joined-groups";

/**
 * Group leave/remove E2E over lifecycle carrier (L1).
 * ≠ multiparty sync Pass · Soft L3 invent false.
 */
describe("group-lifecycle-sync", () => {
  it("leaveJoined notifies peer · peer drops leaver from roster", async () => {
    const pair = createLinkedLabJoinedGroupsPair();
    const channelFactory = (() => {
      const rooms = new Map<string, Set<(event: MessageEvent) => void>>();
      return (name: string) => {
        if (!rooms.has(name)) {
          rooms.set(name, new Set());
        }
        const listeners = rooms.get(name)!;
        return {
          addEventListener: (_type: string, listener: (event: MessageEvent) => void) => {
            listeners.add(listener);
          },
          removeEventListener: (_type: string, listener: (event: MessageEvent) => void) => {
            listeners.delete(listener);
          },
          postMessage: (data: unknown) => {
            const event = { data } as MessageEvent;
            for (const listener of [...listeners]) {
              listener(event);
            }
          },
          close: () => {
            listeners.clear();
          },
        } as BroadcastChannel;
      };
    })();

    const carrierA = createBroadcastChannelDmCarrier({ channelFactory });
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory });
    const alice = attachGroupLifecycleNotify({
      ports: pair.alice,
      selfPubkey: pair.alicePubkey,
      carrier: carrierA,
    });
    // Separate peer store for dual-window honesty (shared pair store would already sync).
    // Here we still prove publish + apply path: B applies inbound remove of A.
    const unsubB = subscribeDmCarrierTrustCrm({
      carrier: carrierB!,
      selfPeerId: pair.bobPubkey,
      ingestPlaintext: async (plaintext) => {
        await applyInboundGroupLifecycle({
          plaintext,
          selfPubkey: pair.bobPubkey,
          joinedGroupsPorts: pair.bob,
        });
      },
    });

    try {
      const room = await alice.createJoined({ name: "e2e-room" });
      await alice.inviteMember({ groupId: room.id, memberPubkey: pair.bobPubkey });
      expect((await pair.bob.listMembers(room.id)).some(
        (row) => row.memberPubkey === pair.alicePubkey,
      )).toBe(true);

      await alice.leaveJoined(room.id);
      await new Promise((resolve) => setTimeout(resolve, 0));

      const bobMembers = await pair.bob.listMembers(room.id);
      expect(bobMembers.some((row) => row.memberPubkey === pair.alicePubkey)).toBe(false);
    } finally {
      unsubB();
      carrierA?.close();
      carrierB?.close();
    }
  });
});
