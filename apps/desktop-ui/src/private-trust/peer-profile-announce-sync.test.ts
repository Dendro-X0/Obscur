import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import {
  buildTrustProfileAnnounce,
  encodeTrustProfileAnnounce,
  isTrustProfileAnnouncePlaintext,
} from "../trust/trust-profile-announce";
import { createBroadcastChannelDmCarrier } from "./broadcast-channel-dm-carrier";
import { isTrustCrmCarrierBody, subscribeDmCarrierTrustCrm } from "./dm-carrier-trust-crm";
import {
  applyInboundTrustProfileAnnounce,
  publishSelfProfileToTrustedPeers,
} from "./peer-profile-announce-sync";

/**
 * Remaster Soft L3 — identity face E2E over DM carrier (L1).
 * ≠ Soft L3 Fixed · ≠ kind-0 Pass · ≠ invent contacts.
 */
describe("peer-profile-announce-sync", () => {
  it("publishes face to trusted peer · peer applies label/avatar · strangers refused", async () => {
    const pubkeyA = "a8".repeat(32);
    const pubkeyB = "b8".repeat(32);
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
    const profileA = createLabTrustPorts({ selfPubkey: pubkeyA });
    const profileB = createLabTrustPorts({ selfPubkey: pubkeyB });

    await profileA.upsertPeer({ peerPubkey: pubkeyB, state: "trusted" });
    await profileB.upsertPeer({ peerPubkey: pubkeyA, state: "trusted" });

    const unsubB = subscribeDmCarrierTrustCrm({
      carrier: carrierB!,
      selfPeerId: pubkeyB,
      ingestPlaintext: async (plaintext) => {
        await applyInboundTrustProfileAnnounce({
          plaintext,
          selfPubkey: pubkeyB,
          trustPorts: profileB,
        });
      },
    });

    try {
      const published = await publishSelfProfileToTrustedPeers({
        carrier: carrierA!,
        trustPorts: profileA,
        selfPubkey: pubkeyA,
        face: {
          displayName: "Ada",
          avatarUrl: "https://example.com/ada.png",
        },
      });
      expect(published).toBe(1);
      await new Promise((resolve) => setTimeout(resolve, 0));

      const edge = (await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA);
      expect(edge?.displayLabel).toBe("Ada");
      expect(edge?.avatarUrl).toBe("https://example.com/ada.png");

      // Stranger announce refused (no trusted edge).
      const stranger = createLabTrustPorts({ selfPubkey: "c8".repeat(32) });
      const applied = await applyInboundTrustProfileAnnounce({
        plaintext: encodeTrustProfileAnnounce(buildTrustProfileAnnounce({
          fromPubkey: pubkeyA,
          toPubkey: "c8".repeat(32),
          displayName: "Nope",
        })),
        selfPubkey: "c8".repeat(32),
        trustPorts: stranger,
      });
      expect(applied).toBe(false);
      expect(await stranger.listEdges()).toEqual([]);
    } finally {
      unsubB();
      carrierA?.close();
      carrierB?.close();
    }
  });

  it("CRM carrier body includes profile announce", () => {
    const plaintext = encodeTrustProfileAnnounce(buildTrustProfileAnnounce({
      fromPubkey: "aa".repeat(32),
      toPubkey: "bb".repeat(32),
      displayName: "Bee",
    }));
    expect(isTrustProfileAnnouncePlaintext(plaintext)).toBe(true);
    expect(isTrustCrmCarrierBody(plaintext)).toBe(true);
    expect(isTrustCrmCarrierBody("hello chat")).toBe(false);
  });

  it("keeps compressed local data-URL avatars (≠ 2KB strip)", () => {
    const dataUrl = `data:image/jpeg;base64,${"A".repeat(8_000)}`;
    const payload = buildTrustProfileAnnounce({
      fromPubkey: "aa".repeat(32),
      toPubkey: "bb".repeat(32),
      displayName: "Cam",
      avatarUrl: dataUrl,
    });
    expect(payload.avatarUrl).toBe(dataUrl);
    expect(payload.avatarUrl.length).toBeGreaterThan(2048);
  });
});
