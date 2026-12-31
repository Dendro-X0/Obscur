import { describe, expect, it } from "vitest";
import { createLabSfuPorts, SFU_HARD_CAP } from "./sfu-ports";

describe("R5j lab SFU ports", () => {
  it("offline without operator URL · join refused · sfuVideoClaimable false", () => {
    const sfu = createLabSfuPorts();
    expect(sfu.getHealth()).toBe("offline");
    expect(sfu.getStatus().sfuVideoClaimable).toBe(false);
    sfu.setAcceptedMembers(["aa".repeat(32)]);
    sfu.openRoom("room-1");
    expect(sfu.join("aa".repeat(32)).ok).toBe(false);
    expect(sfu.join("aa".repeat(32))).toMatchObject({ reason: "sfu_offline" });
  });

  it("healthy + ACL · stranger refused · member joins · cap N≤8", () => {
    const sfu = createLabSfuPorts({ operatorUrl: "https://sfu.example.local" });
    expect(sfu.getHealth()).toBe("healthy");
    const members = Array.from({ length: SFU_HARD_CAP }, (_, i) => (
      `${i.toString(16).padStart(2, "0")}${"a".repeat(62)}`
    ));
    sfu.setAcceptedMembers(members);
    sfu.openRoom("room-acl");
    expect(sfu.canJoin("ff".repeat(32)).ok).toBe(false);
    expect(sfu.canJoin("ff".repeat(32))).toMatchObject({ reason: "not_accepted_member" });

    for (const peer of members) {
      const joined = sfu.join(peer);
      expect(joined.ok).toBe(true);
    }
    expect(sfu.getStatus().participantPeerIds).toHaveLength(SFU_HARD_CAP);
    expect(sfu.join(members[0]!)).toMatchObject({ reason: "already_joined" });

    sfu.setAcceptedMembers([...members, "ee".repeat(32)]);
    expect(sfu.join("ee".repeat(32))).toMatchObject({ reason: "room_full" });
    expect(sfu.getStatus().sfuVideoClaimable).toBe(false);
  });

  it("degraded inject keeps claimable false", () => {
    const sfu = createLabSfuPorts({
      operatorUrl: "https://sfu.example.local",
      forceDegraded: true,
    });
    expect(sfu.getHealth()).toBe("degraded");
    expect(sfu.getStatus().sfuVideoClaimable).toBe(false);
  });

  it("R5l video attach requires join · session ready ≥2 · claimable false", () => {
    const sfu = createLabSfuPorts({ operatorUrl: "https://sfu.example.local" });
    const alice = "aa".repeat(32);
    const bob = "bb".repeat(32);
    sfu.setAcceptedMembers([alice, bob]);
    expect(sfu.setVideoAttached(alice, true)).toMatchObject({ reason: "room_not_open" });
    sfu.openRoom("video-session");
    expect(sfu.setVideoAttached(alice, true)).toMatchObject({ reason: "not_joined" });
    expect(sfu.join(alice).ok).toBe(true);
    expect(sfu.setVideoAttached(alice, true).ok).toBe(true);
    expect(sfu.getStatus().videoSessionReady).toBe(false);
    expect(sfu.join(bob).ok).toBe(true);
    expect(sfu.setVideoAttached(bob, true).ok).toBe(true);
    expect(sfu.listVideoAttached()).toEqual([alice, bob]);
    expect(sfu.getStatus().videoSessionReady).toBe(true);
    expect(sfu.getStatus().sfuVideoClaimable).toBe(false);
    sfu.leave(alice);
    expect(sfu.listVideoAttached()).toEqual([bob]);
    expect(sfu.getStatus().videoSessionReady).toBe(false);
    expect(sfu.getStatus().sfuVideoClaimable).toBe(false);
  });
});
