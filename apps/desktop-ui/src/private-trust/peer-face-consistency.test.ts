import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import {
  publishFriendCodeDeviceClaim,
  resetFriendCodeDeviceClaimsForTests,
} from "../settings/friend-code-device-claims";
import { applyDeviceClaimsToTrustedCrm } from "./peer-face-consistency";
import {
  applyInboundTrustProfileAnnounce,
} from "./peer-profile-announce-sync";
import {
  buildTrustProfileAnnounce,
  encodeTrustProfileAnnounce,
} from "../trust/trust-profile-announce";

describe("peer-face-consistency", () => {
  beforeEach(() => {
    resetFriendCodeDeviceClaimsForTests();
  });

  afterEach(() => {
    resetFriendCodeDeviceClaimsForTests();
  });

  it("applies friend-code claim avatar onto trusted CRM edge", async () => {
    const pubkeyA = "a1".repeat(32);
    const pubkeyB = "b1".repeat(32);
    const ports = createLabTrustPorts({ selfPubkey: pubkeyB });
    await ports.upsertPeer({ peerPubkey: pubkeyA, state: "trusted" });

    const avatarUrl = "data:image/jpeg;base64,QQQQ";
    expect(publishFriendCodeDeviceClaim({
      profileId: "lab-a",
      friendCode: "OBSCUR-9BKUZB",
      pubkey: pubkeyA,
      displayName: "Tester 1",
      avatarUrl,
    })).not.toBeNull();

    const applied = await applyDeviceClaimsToTrustedCrm(ports);
    expect(applied).toBe(1);
    const edge = (await ports.listEdges()).find((row) => row.peerPubkey === pubkeyA);
    expect(edge?.displayLabel).toBe("Tester 1");
    expect(edge?.avatarUrl).toBe(avatarUrl);
  });

  it("name-only announce does not wipe an existing peer avatar", async () => {
    const pubkeyA = "a2".repeat(32);
    const pubkeyB = "b2".repeat(32);
    const ports = createLabTrustPorts({ selfPubkey: pubkeyB });
    await ports.upsertPeer({ peerPubkey: pubkeyA, state: "trusted" });
    await ports.setPeerLabel?.({
      peerPubkey: pubkeyA,
      label: "Tester 1",
      avatarUrl: "https://example.com/face.png",
    });

    const applied = await applyInboundTrustProfileAnnounce({
      plaintext: encodeTrustProfileAnnounce(buildTrustProfileAnnounce({
        fromPubkey: pubkeyA,
        toPubkey: pubkeyB,
        displayName: "Tester 1",
      })),
      selfPubkey: pubkeyB,
      trustPorts: ports,
    });
    expect(applied).toBe(true);
    const edge = (await ports.listEdges()).find((row) => row.peerPubkey === pubkeyA);
    expect(edge?.avatarUrl).toBe("https://example.com/face.png");
    expect(edge?.displayLabel).toBe("Tester 1");
  });
});
